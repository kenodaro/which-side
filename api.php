<?php
/*
 * Which Side? Live: the game server.
 * Copyright (c) 2026 Ken Odaro. Released 30 November 2026 under the MIT licence (see LICENSE).
 *
 * Stores each game as a JSON file in ./data (no database needed).
 * Needs PHP 7.4+ (8.x recommended) and a writable data/ folder.
 */

// Never show PHP errors to visitors: they can reveal file paths. Errors still go to the server log.
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");

/* First-time setup needs a code, so nobody else can claim the main teacher account before you.
   By default the app writes a random code to data/setup-code.php; open that file in your hosting
   file manager to read it. Or set your own code here before uploading. */
const SETUP_CODE = '';   // leave empty to use the random code the app writes to data/setup-code.php

const DATA_DIR    = __DIR__ . '/data';
const MAX_PLAYERS = 80;
const GAME_TTL    = 12 * 3600;            // live game files older than this are tidied away (finished ones are archived first)
const ARCHIVE_DIR = DATA_DIR . '/archive';  // finished games, kept until a teacher deletes them
const GRACE_MS    = 1000;             // late answers still count for this long after the clock hits 0
const MODES       = ['tap', 'spot', 'name', 'letters', 'context', 'angles', 'mixed', 'custom'];
const SETS_DIR    = DATA_DIR . '/sets';     // teachers' own question sets
const MAX_QS      = 50;                     // questions per set
const MAX_IMG     = 450000;                 // bytes of base64 per picture (the editor shrinks pictures well below this)
const BLOCKED     = ['fuck', 'shit', 'cunt', 'bitch', 'dick', 'cock', 'pussy', 'wank', 'twat', 'slag', 'whore', 'nigg', 'fag', 'retard', 'porn', 'sex', 'penis', 'vagina', 'bastard', 'arse', 'prick', 'nonce', 'paki', 'spaz'];

$raw_in = file_get_contents('php://input', false, null, 0, 30000001);
if (strlen($raw_in) > 30000000) { http_response_code(413); echo json_encode(['error' => 'That request is too big.']); exit; }
$in = json_decode($raw_in, true);
if (!is_array($in)) $in = [];
$in = array_merge($_GET, $in);
$action = (string)($in['a'] ?? '');

// Only pictures may be fetched with a plain link; everything else must be a POST from this site.
if ($action !== 'img') {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); echo json_encode(['error' => 'Use POST.']); exit; }
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && strcasecmp((string)parse_url($origin, PHP_URL_HOST), (string)preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) !== 0) {
        http_response_code(403); echo json_encode(['error' => 'Requests from other websites are not allowed.']); exit;
    }
}

function out($data, $code = 200) { http_response_code($code); echo json_encode($data); exit; }
function fail($msg, $code = 400) { out(['error' => $msg], $code); }
/* Data files are .php with an exit line first, so a browser can never read them. */
const GUARD = "<?php exit; ?>\n";
function dec($raw) { if (strpos($raw, GUARD) === 0) $raw = substr($raw, strlen(GUARD)); return json_decode($raw, true); }
function enc($d) { return GUARD . json_encode($d); }

function now_ms() { return (int)round(microtime(true) * 1000); }
function str($v, $max = 64) { return substr(trim((string)$v), 0, $max); }

function game_path($pin) {
    if (!preg_match('/^\d{6}$/', (string)$pin)) fail('That PIN should be 6 digits.');
    return DATA_DIR . "/g$pin.php";
}

/* Open a game with an exclusive lock, let $fn change it, save if changed. */
function with_game($pin, callable $fn) {
    $path = game_path($pin);
    if (!is_file($path)) {
        if (throttled('pinmiss:' . client_ip(), 60, 600)) fail('Too many wrong PINs from this connection. Wait a few minutes.', 429);
        fail('Game not found. Check the PIN with your teacher.', 404);
    }
    $fh = fopen($path, 'c+');
    if (!$fh || !flock($fh, LOCK_EX)) fail('Server busy, try again.', 503);
    $raw = stream_get_contents($fh);
    $g = dec($raw);
    if (!is_array($g)) { flock($fh, LOCK_UN); fclose($fh); fail('Game file damaged.', 500); }
    try {
        tick($g);
        $result = $fn($g);
    } finally {
        $new = enc($g);
        if ($new !== $raw) { ftruncate($fh, 0); rewind($fh); fwrite($fh, $new); fflush($fh); }
        flock($fh, LOCK_UN);
        fclose($fh);
    }
    return $result;
}

/* Close the question when time is up or everyone has answered. */
function tick(&$g) {
    if ($g['phase'] !== 'question') return;
    $qi = (string)$g['qi'];
    $total = count($g['players']);
    $answered = 0;
    foreach ($g['players'] as $p) if (isset($p['ans'][$qi])) $answered++;
    if (now_ms() >= $g['qEnd'] + GRACE_MS || ($total > 0 && $answered >= $total)) {
        $g['phase'] = 'reveal';
        foreach ($g['players'] as $id => $p) {
            if (!isset($p['ans'][$qi])) { $g['players'][$id]['streak'] = 0; $g['players'][$id]['lastPts'] = 0; }
        }
    }
}

/* ---------- teacher accounts ---------- */
const TEACHERS_FILE = DATA_DIR . '/teachers.php';
const LOGINS_FILE   = DATA_DIR . '/logins.php';
const THROTTLE_FILE = DATA_DIR . '/throttle.php';
const CONFIG_FILE   = DATA_DIR . '/config.php';
const SETUP_FILE    = DATA_DIR . '/setup-code.php';   // first-run code, readable only through the hosting file manager
const RETENTION_CHOICES = [30, 90, 180, 365, 0];      // days to keep saved games; 0 = keep until deleted

function config() { $c = is_file(CONFIG_FILE) ? dec((string)@file_get_contents(CONFIG_FILE)) : null; return array_merge(['retentionDays' => 90], is_array($c) ? $c : []); }
function client_ip() { return (string)($_SERVER['REMOTE_ADDR'] ?? 'x'); }
/* Count an event for $key; true once it has happened more than $max times in $window seconds. */
function throttled($key, $max, $window, $count = true) {
    if (!is_dir(DATA_DIR) || !is_writable(DATA_DIR)) return false;
    return json_file(THROTTLE_FILE, function (&$d) use ($key, $max, $window, $count) {
        $now = time();
        if (mt_rand(1, 50) === 1) foreach ($d as $k => $v) if ($v[1] < $now - 3600) unset($d[$k]);   // tidy now and then
        if (!isset($d[$key]) || $d[$key][1] < $now - $window) $d[$key] = [0, $now];
        if ($count) $d[$key][0]++;
        return $d[$key][0] > $max;
    });
}
/* The first-run setup code: SETUP_CODE if set in this file, otherwise a random one written to data/setup-code.php. */
function setup_code() {
    if (SETUP_CODE !== '') return SETUP_CODE;
    if (is_file(SETUP_FILE) && preg_match('/SETUP CODE: ([A-Z0-9-]{9})/', (string)file_get_contents(SETUP_FILE), $m)) return $m[1];
    $abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; $c = '';
    for ($i = 0; $i < 8; $i++) { $c .= $abc[random_int(0, strlen($abc) - 1)]; if ($i === 3) $c .= '-'; }
    @file_put_contents(SETUP_FILE, "<?php exit; ?>\nWhich Side? first-time setup\nSETUP CODE: $c\nType this code on the setup screen to create the main teacher account.\nThis file is deleted once the account exists.\n", LOCK_EX);
    return $c;
}

function session_open() {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    session_name('ws_teacher');
    // Keep teacher logins in our own folder for 12 hours. Shared hosting often
    // clears the default session folder after ~24 minutes, which logged the board out mid-lesson.
    $dir = DATA_DIR . '/sess';
    if (!is_dir($dir)) @mkdir($dir, 0700);
    if (is_dir($dir) && is_writable($dir)) session_save_path($dir);
    ini_set('session.gc_maxlifetime', '43200');
    $path = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/')), '/') . '/';
    session_set_cookie_params(['lifetime' => 43200, 'path' => $path, 'httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
    session_start();
}
/* The logged-in teacher's username, or null. Students never get a session. */
function teacher() {
    static $t = false;
    if ($t !== false) return $t;
    if (empty($_COOKIE['ws_teacher'])) return $t = null;
    session_open();
    $t = $_SESSION['teacher'] ?? null;
    $all = $t ? teachers() : [];
    if ($t && !isset($all[$t])) $t = null;   // account was removed
    if ($t && (int)($_SESSION['sv'] ?? 0) !== (int)($all[$t]['sv'] ?? 0)) $t = null;   // password changed since this login
    if ($t && ($_SESSION['seen'] ?? 0) < time() - 120) $_SESSION['seen'] = time();  // touch the session so it isn't cleaned up
    session_write_close();
    return $t;
}
function need_teacher() { $t = teacher(); if (!$t) fail('Please log in as a teacher.', 401); return $t; }
function set_teacher($name) {
    session_open();
    session_regenerate_id(true);
    if ($name === null) { $_SESSION = []; session_destroy(); }
    else { $_SESSION['teacher'] = $name; $_SESSION['sv'] = (int)(teachers()[$name]['sv'] ?? 0); }
    if ($name !== null) session_write_close();
}
function json_file($path, callable $fn) {   // locked read-modify-write of a small JSON file
    $fh = fopen($path, 'c+'); flock($fh, LOCK_EX);
    $raw = stream_get_contents($fh); $d = dec($raw); if (!is_array($d)) $d = [];
    $res = $fn($d);
    $new = enc($d);
    if ($new !== $raw) { ftruncate($fh, 0); rewind($fh); fwrite($fh, $new); fflush($fh); }
    flock($fh, LOCK_UN); fclose($fh);
    return $res;
}
function is_admin($u) {   // the main teacher: flagged at setup, or the oldest account on older installs
    $all = teachers(); if (!isset($all[$u])) return false;
    foreach ($all as $k => $v) if (!empty($v['admin'])) return $k === $u;
    $first = null; $ft = PHP_INT_MAX; foreach ($all as $k => $v) if (($v['created'] ?? 0) < $ft) { $ft = $v['created'] ?? 0; $first = $k; }
    return $first === $u;
}
function teachers() { $d = is_file(TEACHERS_FILE) ? dec(file_get_contents(TEACHERS_FILE)) : []; return is_array($d) ? $d : []; }
function check_new_account($in) {
    $u = strtolower(str($in['username'] ?? '', 40));
    $p = (string)($in['password'] ?? '');
    if (!preg_match('/^[a-z0-9._@-]{3,32}$/', $u)) fail('Username: 3 to 32 letters, numbers, dots, dashes or @.');
    if (strlen($p) < 8) fail('Password needs at least 8 characters.');
    return [$u, $p];
}
function writable_data() { if (!is_dir(DATA_DIR) || !is_writable(DATA_DIR)) fail('The data folder is missing or not writable on the server.', 500); }

function is_host($g) { $t = teacher(); return $t !== null && isset($g['owner']) && hash_equals($g['owner'], $t); }
function need_host($g) { if (!is_host($g)) fail('Only the teacher who created this game can run it.', 403); }

function ranked($g) {
    $list = [];
    foreach ($g['players'] as $id => $p) {
        $list[] = ['id' => $id, 'name' => $p['name'], 'score' => $p['score'], 'streak' => $p['streak'], 'lastPts' => $p['lastPts'] ?? 0, 'correct' => $p['correct'] ?? 0];
    }
    usort($list, function ($a, $b) { return $b['score'] <=> $a['score'] ?: strcasecmp($a['name'], $b['name']); });
    $rank = 0; $prev = null;
    foreach ($list as $i => &$row) { if ($row['score'] !== $prev) { $rank = $i + 1; $prev = $row['score']; } $row['rank'] = $rank; }
    return $list;
}

/* Save a finished game for the Past games page: no login tokens, just names, answers and settings. */
function archive_game(&$g) {
    if (!empty($g['archived']) || ($g['qi'] ?? -1) < 0 || count($g['players']) === 0) return;
    if (!is_dir(ARCHIVE_DIR)) @mkdir(ARCHIVE_DIR, 0700);
    $id = 'a' . $g['created'] . '-' . $g['pin'];
    // a question that was cut off before anyone answered doesn't count
    $played = $g['qi'] + 1; $last = (string)$g['qi']; $any = false;
    foreach ($g['players'] as $p) if (is_array($p['ans']) && isset($p['ans'][$last])) $any = true;
    if (!$any) $played--;
    if ($played < 1) return;
    $players = [];
    foreach ($g['players'] as $p) {
        $ans = [];
        if (is_array($p['ans'])) foreach ($p['ans'] as $k => $a) $ans[(string)$k] = ['v' => $a['v'], 'ok' => (bool)$a['ok'], 'pts' => (int)$a['pts']];
        $players[] = ['name' => $p['name'], 'score' => (int)$p['score'], 'correct' => (int)($p['correct'] ?? 0), 'ans' => (object)$ans];
    }
    usort($players, function ($a, $b) { return $b['score'] <=> $a['score']; });
    $rec = ['id' => $id, 'pin' => $g['pin'], 'owner' => $g['owner'] ?? '', 'label' => $g['label'] ?? '', 'mode' => $g['mode'],
            'n' => $g['n'], 'timer' => $g['timer'], 'seed' => $g['seed'], 'created' => $g['created'], 'ended' => time(),
            'played' => $played, 'players' => $players];
    if (isset($g['qs'])) { $rec['qs'] = $g['qs']; $rec['setTitle'] = $g['setTitle'] ?? ''; }
    if (@file_put_contents(ARCHIVE_DIR . "/$id.php", enc($rec), LOCK_EX) !== false) $g['archived'] = $id;
}
/* Archive finished games, and tidy away live files that are old. */
function cleanup() {
    foreach (glob(DATA_DIR . '/g[0-9]*.php') ?: [] as $f) {
        $old = filemtime($f) < time() - GAME_TTL;
        $g = dec((string)@file_get_contents($f));
        if (!is_array($g)) { if ($old) @unlink($f); continue; }
        if (empty($g['archived']) && ($g['phase'] === 'end' || $old)) {
            archive_game($g);
            if (!empty($g['archived']) && !$old) @file_put_contents($f, enc($g), LOCK_EX);
        }
        if ($old) @unlink($f);
    }
    foreach (glob(DATA_DIR . '/gi[0-9]*.php') ?: [] as $f) if (filemtime($f) < time() - GAME_TTL) @unlink($f);
    $days = (int)config()['retentionDays'];
    if ($days > 0) foreach (glob(ARCHIVE_DIR . '/a*.php') ?: [] as $f) if (filemtime($f) < time() - $days * 86400) @unlink($f);
}
/* ---------- question sets ---------- */
function set_path($id) { if (!preg_match('/^s\d+[a-f0-9]{6}$/', (string)$id)) fail('Unknown question set.', 404); return SETS_DIR . "/$id.php"; }
function load_set($id) { $p = set_path($id); $r = is_file($p) ? dec((string)file_get_contents($p)) : null; if (!is_array($r)) fail('That question set no longer exists.', 404); return $r; }
function can_use_set($r, $t) { return ($r['owner'] ?? '') === $t || !empty($r['shared']) || is_admin($t); }
function clean_questions($qs) {
    if (!is_array($qs) || count($qs) < 1) fail('Add at least one question.');
    if (count($qs) > MAX_QS) fail('A set can have up to ' . MAX_QS . ' questions.');
    $out = [];
    foreach (array_values($qs) as $i => $q) {
        $n = $i + 1;
        $text = trim(str($q['q'] ?? '', 300));
        $img = (string)($q['img'] ?? '');
        if ($img !== '') {
            if (strlen($img) > MAX_IMG || !preg_match('#^data:image/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$#', $img, $m)) fail("Question $n: the picture is too big or not a JPEG, PNG or WebP.");
            $bin = base64_decode($m[2], true);
            $info = $bin === false ? false : @getimagesizefromstring($bin);
            // the bytes must really be the picture type they claim to be
            if ($info === false || ($info['mime'] ?? '') !== 'image/' . $m[1]) fail("Question $n: that picture couldn't be read.");
            if ($info[0] < 8 || $info[1] < 8 || $info[0] > 4000 || $info[1] > 4000) fail("Question $n: pictures must be between 8 and 4000 pixels wide and tall.");
        }
        if ($text === '' && $img === '') fail("Question $n needs some question text or a picture.");
        $opts = [];
        foreach ((array)($q['opts'] ?? []) as $o) { $o = trim(str($o, 80)); if ($o !== '') $opts[] = $o; }
        if (count($opts) < 2 || count($opts) > 4) fail("Question $n needs 2 to 4 answer options.");
        $ans = (int)($q['ans'] ?? -1);
        if ($ans < 0 || $ans >= count($opts)) fail("Question $n: tick which answer is correct.");
        $out[] = ['q' => $text, 'opts' => $opts, 'ans' => $ans, 'img' => $img];
    }
    return $out;
}
function archive_path($id) { if (!preg_match('/^a\d+-\d{6}$/', (string)$id)) fail('Unknown game.', 404); return ARCHIVE_DIR . "/$id.php"; }
function can_see($rec) { $t = teacher(); return $t && (($rec['owner'] ?? '') === $t || is_admin($t)); }

switch ($action) {

case 'auth': {   // who is logged in, and does the first teacher account still need making?
    $t = teacher();
    $setup = count(teachers()) === 0;
    if ($setup && is_dir(DATA_DIR) && is_writable(DATA_DIR)) setup_code();   // make sure the code file exists to be found
    out(['teacher' => $t, 'admin' => $t ? is_admin($t) : false, 'setup' => $setup, 'codeFrom' => SETUP_CODE !== '' ? 'api' : 'file']);
}

case 'setup': {  // first run only: create the first teacher account
    writable_data();
    if (count(teachers()) > 0) fail('A teacher account already exists. Log in instead.');
    if (throttled('setup:' . client_ip(), 10, 600, false)) fail('Too many wrong codes. Wait 10 minutes.', 429);
    if (!hash_equals(setup_code(), strtoupper(trim((string)($in['code'] ?? ''))))) { throttled('setup:' . client_ip(), 10, 600); fail('That setup code is not right.', 403); }
    [$u, $p] = check_new_account($in);
    $ok = json_file(TEACHERS_FILE, function (&$d) use ($u, $p) {
        if (count($d) > 0) return false;
        $d[$u] = ['hash' => password_hash($p, PASSWORD_DEFAULT), 'created' => time(), 'admin' => true];
        return true;
    });
    if (!$ok) fail('A teacher account already exists. Log in instead.');
    @unlink(SETUP_FILE);
    set_teacher($u);
    out(['teacher' => $u]);
}

case 'login': {
    writable_data();
    $ip = client_ip();
    $u = strtolower(str($in['username'] ?? '', 40));
    $p = (string)($in['password'] ?? '');
    // 5 wrong passwords for one account from one connection, or 30 for anything from one connection, pauses login for 10 minutes.
    // Counting per account means one teacher's mistakes on a shared college network don't lock out colleagues.
    if (throttled("login:$ip:$u", 4, 600, false) || throttled("loginip:$ip", 29, 600, false)) fail('Too many wrong passwords. Wait 10 minutes and try again.', 429);
    $all = teachers();
    // check a dummy hash for unknown usernames too, so response time doesn't reveal which accounts exist
    $hash = $all[$u]['hash'] ?? '$2y$10$SUXdebq9T68JrRK.71vDIOb1upzz/.u1/5XcOj.epEiQzNnxQvake';
    if (!password_verify($p, $hash) || !isset($all[$u])) {
        throttled("login:$ip:$u", 5, 600); throttled("loginip:$ip", 30, 600);
        fail('Username or password not recognised.', 401);
    }
    set_teacher($u);
    out(['teacher' => $u]);
}

case 'logout': {
    if (teacher()) set_teacher(null);
    out(['ok' => true]);
}

case 'add_teacher': {  // the main teacher adds a colleague
    if (!is_admin(need_teacher())) fail('Only the main teacher can add accounts.', 403);
    [$u, $p] = check_new_account($in);
    $ok = json_file(TEACHERS_FILE, function (&$d) use ($u, $p) {
        if (isset($d[$u])) return false;
        $d[$u] = ['hash' => password_hash($p, PASSWORD_DEFAULT), 'created' => time()];
        return true;
    });
    if (!$ok) fail('That username is already taken.');
    out(['ok' => true, 'added' => $u]);
}

case 'about': {  // public: how long results are kept (shown to students on the join page)
    out(['retentionDays' => (int)config()['retentionDays']]);
}

case 'set_retention': {  // main teacher: how long saved games are kept
    if (!is_admin(need_teacher())) fail('Only the main teacher can change this.', 403);
    $d = (int)($in['days'] ?? -1);
    if (!in_array($d, RETENTION_CHOICES, true)) fail('Pick one of the options.');
    json_file(CONFIG_FILE, function (&$c) use ($d) { $c['retentionDays'] = $d; });
    cleanup();
    out(['retentionDays' => $d]);
}

case 'teachers': {  // settings page: the main teacher sees everyone, others see themselves
    $t = need_teacher(); $admin = is_admin($t);
    $count = [];
    foreach (glob(ARCHIVE_DIR . '/a*.php') ?: [] as $f) { $r = dec((string)@file_get_contents($f)); if (is_array($r)) $count[$r['owner'] ?? ''] = ($count[$r['owner'] ?? ''] ?? 0) + 1; }
    $list = [];
    foreach (teachers() as $u => $v) if ($admin || $u === $t) $list[] = ['username' => $u, 'admin' => is_admin($u), 'created' => $v['created'] ?? 0, 'games' => $count[$u] ?? 0, 'me' => $u === $t];
    usort($list, function ($a, $b) { return $a['created'] <=> $b['created']; });
    out(['admin' => $admin, 'teachers' => $list, 'retentionDays' => (int)config()['retentionDays']]);
}

case 'delete_teacher': {
    $t = need_teacher();
    if (!is_admin($t)) fail('Only the main teacher can remove accounts.', 403);
    $u = strtolower(str($in['username'] ?? '', 40));
    if ($u === $t) fail("You can't remove your own account.");
    $ok = json_file(TEACHERS_FILE, function (&$d) use ($u) { if (!isset($d[$u])) return false; unset($d[$u]); return true; });
    if (!$ok) fail('No account with that username.');
    out(['ok' => true]);
}

case 'change_password': {
    $t = need_teacher();
    $old = (string)($in['current'] ?? ''); $new = (string)($in['password'] ?? '');
    if (strlen($new) < 8) fail('New password needs at least 8 characters.');
    $all = teachers();
    if (!password_verify($old, $all[$t]['hash'])) fail('Your current password is not right.');
    json_file(TEACHERS_FILE, function (&$d) use ($t, $new) { $d[$t]['hash'] = password_hash($new, PASSWORD_DEFAULT); $d[$t]['sv'] = (int)($d[$t]['sv'] ?? 0) + 1; });
    set_teacher($t);   // this device stays logged in; every other device is logged out
    out(['ok' => true]);
}

case 'img': {  // a picture for a custom question; only once that question has been asked
    $pin = (string)($in['pin'] ?? ''); $qi = (int)($in['qi'] ?? -1);
    $g = dec((string)@file_get_contents(game_path($pin)));
    if (!is_array($g) || $qi < 0 || $qi > ($g['qi'] ?? -1)) { http_response_code(404); exit; }
    $imgs = dec((string)@file_get_contents(DATA_DIR . "/gi$pin.php"));
    $img = is_array($imgs) ? ($imgs[$qi] ?? '') : '';
    if (!preg_match('#^data:(image/(?:jpeg|png|webp));base64,(.+)$#', $img, $m)) { http_response_code(404); exit; }
    header('Content-Type: ' . $m[1]); header('Cache-Control: private, max-age=3600'); header_remove('Pragma');
    header("Content-Security-Policy: default-src 'none'; sandbox");
    echo base64_decode($m[2]); exit;
}

case 'sets': {  // my question sets, plus ones colleagues have shared
    $t = need_teacher(); $admin = is_admin($t);
    $list = [];
    foreach (glob(SETS_DIR . '/s*.php') ?: [] as $f) {
        $r = dec((string)@file_get_contents($f));
        if (!is_array($r) || !can_use_set($r, $t)) continue;
        $list[] = ['id' => $r['id'], 'title' => $r['title'], 'owner' => $r['owner'], 'shared' => !empty($r['shared']), 'count' => count($r['questions']),
                   'updated' => $r['updated'], 'mine' => $r['owner'] === $t, 'pics' => count(array_filter($r['questions'], function ($q) { return $q['img'] !== ''; }))];
    }
    usort($list, function ($a, $b) { return ($b['mine'] <=> $a['mine']) ?: ($b['updated'] <=> $a['updated']); });
    out(['sets' => $list, 'admin' => $admin]);
}

case 'set': {
    $t = need_teacher(); $r = load_set((string)($in['id'] ?? ''));
    if (!can_use_set($r, $t)) fail('Question set not found.', 404);
    $r['mine'] = $r['owner'] === $t;
    out($r);
}

case 'save_set': {
    writable_data();
    $t = need_teacher();
    $title = trim(preg_replace('/\s+/', ' ', str($in['title'] ?? '', 60)));
    if ($title === '') fail('Give the set a title.');
    $qs = clean_questions($in['questions'] ?? null);
    if (!is_dir(SETS_DIR)) @mkdir(SETS_DIR, 0700);
    $id = (string)($in['id'] ?? '');
    $created = time();
    if ($id !== '') {
        $old = load_set($id);
        if ($old['owner'] !== $t) fail('Only the teacher who made this set can change it.', 403);
        $created = $old['created'];
    } else $id = 's' . time() . bin2hex(random_bytes(3));
    $rec = ['id' => $id, 'owner' => $t, 'title' => $title, 'shared' => !empty($in['shared']), 'created' => $created, 'updated' => time(), 'questions' => $qs];
    if (@file_put_contents(set_path($id), enc($rec), LOCK_EX) === false) fail('Could not save. Is the data folder writable?', 500);
    out(['id' => $id]);
}

case 'delete_set': {
    $t = need_teacher(); $r = load_set((string)($in['id'] ?? ''));
    if ($r['owner'] !== $t && !is_admin($t)) fail('Only the teacher who made this set can delete it.', 403);
    @unlink(set_path($r['id']));
    out(['ok' => true]);
}

case 'games': {  // past games list
    $t = need_teacher(); $admin = is_admin($t);
    cleanup();
    $list = [];
    foreach (glob(ARCHIVE_DIR . '/a*.php') ?: [] as $f) {
        $r = dec((string)@file_get_contents($f));
        if (!is_array($r) || (!$admin && ($r['owner'] ?? '') !== $t)) continue;
        $np = count($r['players']); $corr = 0; $silent = 0;
        foreach ($r['players'] as $p) { $corr += $p['correct']; if (count((array)$p['ans']) === 0) $silent++; }
        $list[] = ['id' => $r['id'], 'owner' => $r['owner'], 'label' => $r['label'] !== '' ? $r['label'] : ($r['setTitle'] ?? ''), 'mode' => $r['mode'], 'created' => $r['created'],
                   'players' => $np, 'played' => $r['played'], 'n' => $r['n'], 'silent' => $silent,
                   'accuracy' => $np && $r['played'] ? round(100 * $corr / ($np * $r['played'])) : 0, 'top' => $r['players'][0]['name'] ?? ''];
    }
    usort($list, function ($a, $b) { return $b['created'] <=> $a['created']; });
    out(['admin' => $admin, 'games' => $list]);
}

case 'game': {
    need_teacher();
    $p = archive_path($in['id'] ?? '');
    $r = is_file($p) ? dec((string)file_get_contents($p)) : null;
    if (!is_array($r) || !can_see($r)) fail('Game not found.', 404);
    out($r);
}

case 'delete_game': {
    need_teacher();
    $p = archive_path($in['id'] ?? '');
    $r = is_file($p) ? dec((string)file_get_contents($p)) : null;
    if (!is_array($r) || !can_see($r)) fail('Game not found.', 404);
    @unlink($p);
    out(['ok' => true]);
}

case 'mygame': {  // the teacher's most recent unfinished game, so a refresh can pick it up
    $t = need_teacher();
    $best = null; $bestT = 0;
    foreach (glob(DATA_DIR . '/g[0-9]*.php') ?: [] as $f) {
        $g = dec((string)@file_get_contents($f));
        if (is_array($g) && ($g['owner'] ?? '') === $t && $g['phase'] !== 'end' && $g['created'] > $bestT) { $best = $g['pin']; $bestT = $g['created']; }
    }
    out(['pin' => $best]);
}

case 'create': {
    writable_data();
    $owner = need_teacher();
    cleanup();
    $mode  = in_array($in['mode'] ?? '', MODES, true) ? $in['mode'] : 'tap';
    $n     = (int)($in['n'] ?? 10);     if (!in_array($n, [10, 20, 30], true)) $n = 10;
    $qs = null; $imgs = null; $set = null;
    if ($mode === 'custom') {
        $set = load_set((string)($in['set'] ?? ''));
        if (!can_use_set($set, $owner)) fail('You can\'t use that question set.', 403);
        $qs = []; $imgs = [];
        foreach ($set['questions'] as $q) { $qs[] = ['q' => $q['q'], 'opts' => $q['opts'], 'ans' => $q['ans'], 'img' => $q['img'] !== '']; $imgs[] = $q['img']; }
        $n = count($qs);
    }
    $timer = (int)($in['timer'] ?? 20); if (!in_array($timer, [10, 20, 30], true)) $timer = 20;
    for ($try = 0; $try < 50; $try++) {
        $pin = (string)random_int(100000, 999999);
        $fh = @fopen(game_path($pin), 'x');
        if ($fh) break;
    }
    if (empty($fh)) fail('Could not create a game, try again.', 500);
    $g = ['pin' => $pin, 'owner' => $owner, 'mode' => $mode, 'n' => $n, 'timer' => $timer,
          'seed' => random_int(1, 2000000000), 'phase' => 'lobby', 'qi' => -1, 'qStart' => 0, 'qEnd' => 0,
          'key' => null, 'players' => new stdClass(), 'created' => time(),
          'label' => preg_replace('/[^\p{L}\p{N} ,.\'()&\/-]/u', '', str($in['label'] ?? '', 40))];
    if ($qs !== null) {
        $g['qs'] = $qs; $g['setTitle'] = $set['title'];
        @file_put_contents(DATA_DIR . "/gi$pin.php", enc($imgs), LOCK_EX);   // pictures kept apart so polling stays light
    }
    fwrite($fh, enc($g)); fclose($fh);
    out(['pin' => $pin]);
}

case 'join': {
    $name = preg_replace('/\s+/', ' ', str($in['name'] ?? '', 40));
    if (mb_strlen($name) < 2 || mb_strlen($name) > 16) fail('Pick a name between 2 and 16 characters.');
    if (!preg_match('/^[\p{L}\p{N} _.\'-]+$/u', $name)) fail('Use letters, numbers and spaces only.');
    $flat = strtolower(preg_replace('/[^a-z]/i', '', strtr($name, '013457@$', 'oieastas')));
    foreach (BLOCKED as $w) if (strpos($flat, $w) !== false) fail('Choose a different name, please.');
    $pin = (string)($in['pin'] ?? '');
    if (throttled('join:' . client_ip() . ':' . $pin, 60, 20)) fail('Lots of people are joining at once. Try again in a few seconds.', 429);
    out(with_game($pin, function (&$g) use ($name) {
        if ($g['phase'] === 'end') fail('This game has finished.');
        if (!empty($g['locked'])) fail('Your teacher has locked this game, so no one else can join.');
        foreach ($g['banned'] ?? [] as $b) if (strcasecmp($b, $name) === 0) fail('Your teacher removed that name. Choose a different one.');
        if (count($g['players']) >= MAX_PLAYERS) fail('This game is full.');
        foreach ($g['players'] as $p) if (strcasecmp($p['name'], $name) === 0) fail('Someone already has that name. Try another.');
        $id = bin2hex(random_bytes(6)); $token = bin2hex(random_bytes(12));
        $g['players'][$id] = ['name' => $name, 'token' => $token, 'score' => 0, 'streak' => 0, 'correct' => 0, 'lastPts' => 0, 'ans' => new stdClass()];
        return ['id' => $id, 'token' => $token, 'name' => $name];
    }));
}

case 'answer': {
    out(with_game($in['pin'] ?? '', function (&$g) use ($in) {
        $id = (string)($in['id'] ?? '');
        if (!isset($g['players'][$id]) || !hash_equals($g['players'][$id]['token'], (string)($in['token'] ?? ''))) fail('You are not in this game.', 403);
        if ($g['phase'] !== 'question' || (int)($in['qi'] ?? -1) !== $g['qi']) return ['late' => true];
        $qi = (string)$g['qi'];
        $p = &$g['players'][$id];
        if (!is_array($p['ans'])) $p['ans'] = [];
        if (isset($p['ans'][$qi])) return ['already' => true];
        $v = str($in['v'] ?? '', 8);
        $ok = ($v === $g['key']);
        $frac = min(1, max(0, (now_ms() - $g['qStart']) / max(1, $g['qEnd'] - $g['qStart'])));
        $pts = 0;
        if ($ok) { $pts = (int)round(1000 * (1 - $frac / 2)) + min($p['streak'], 5) * 50; $p['streak']++; $p['correct']++; }
        else $p['streak'] = 0;
        $p['score'] += $pts; $p['lastPts'] = $pts;
        $p['ans'][$qi] = ['v' => $v, 'ok' => $ok, 'pts' => $pts];
        unset($p);
        tick($g);
        return ['locked' => true];
    }));
}

case 'host': {   // host controls: question, reveal, board, end, kick
    out(with_game($in['pin'] ?? '', function (&$g) use ($in) {
        need_host($g);
        $do = (string)($in['do'] ?? '');
        if ($do === 'question') {
            $qi = (int)($in['qi'] ?? -1);
            if ($qi !== $g['qi'] + 1 || $qi >= $g['n']) return ['ignored' => true];
            if (!in_array($g['phase'], ['lobby', 'reveal', 'board'], true)) return ['ignored' => true];
            foreach ($g['players'] as $id => $p) $g['players'][$id]['lastPts'] = 0;
            $g['qi'] = $qi; $g['key'] = isset($g['qs']) ? 'o' . $g['qs'][$qi]['ans'] : str($in['key'] ?? '', 8);
            $g['qStart'] = now_ms() + 600;  // short grace so phones load the triangle
            $g['qEnd'] = $g['qStart'] + $g['timer'] * 1000;
            $g['phase'] = 'question';
        } elseif ($do === 'reveal' && $g['phase'] === 'question') {
            $g['qEnd'] = now_ms() - GRACE_MS; tick($g);
        } elseif ($do === 'board' && $g['phase'] === 'reveal') {
            $g['phase'] = 'board';
        } elseif ($do === 'end') {
            $g['phase'] = 'end';
            archive_game($g);
        } elseif ($do === 'lock') {
            $g['locked'] = !empty($in['on']);
        } elseif ($do === 'kick') {
            $id = (string)($in['id'] ?? '');
            if (isset($g['players'][$id])) { $g['banned'][] = $g['players'][$id]['name']; $g['banned'] = array_slice($g['banned'], -50); }   // a removed name can't simply rejoin
            unset($g['players'][$id]);
            if (!$g['players']) $g['players'] = new stdClass();
        }
        return ['ok' => true];
    }));
}

case 'state': {
    out(with_game($in['pin'] ?? '', function (&$g) use ($in) {
        $qi = (string)$g['qi'];
        $now = now_ms();
        $answered = 0; $dist = [];
        foreach ($g['players'] as $p) {
            if (is_array($p['ans']) && isset($p['ans'][$qi])) { $answered++; $v = $p['ans'][$qi]['v']; $dist[$v] = ($dist[$v] ?? 0) + 1; }
        }
        $s = ['phase' => $g['phase'], 'qi' => $g['qi'], 'n' => $g['n'], 'mode' => $g['mode'], 'seed' => $g['seed'], 'timer' => $g['timer'],
              'startsIn' => max(0, $g['qStart'] - $now), 'endsIn' => max(0, $g['qEnd'] - $now),
              'players' => count($g['players']), 'answered' => $answered];
        $open = $g['phase'] !== 'question';
        if (isset($g['qs'])) {
            $s['setTitle'] = $g['setTitle'] ?? '';
            if ($g['qi'] >= 0 && in_array($g['phase'], ['question', 'reveal', 'board', 'end'], true)) {
                $c = $g['qs'][$g['qi']];
                $s['cq'] = ['q' => $c['q'], 'opts' => $c['opts'], 'img' => $c['img']];
                if ($open || is_host($g)) $s['cq']['ans'] = $c['ans'];
            }
        }
        if (is_host($g)) {
            $s['host'] = true;
            $s['label'] = $g['label'] ?? '';
            $s['locked'] = !empty($g['locked']);
            $s['list'] = ranked($g);
            if ($open) $s['dist'] = (object)$dist;
            if ($g['phase'] === 'end' && isset($g['qs'])) $s['qs'] = array_map(function ($q) { return ['q' => $q['q'], 'opts' => $q['opts'], 'ans' => $q['ans']]; }, $g['qs']);
            if ($g['phase'] === 'end') {
                foreach ($s['list'] as &$row) { $row['answers'] = $g['players'][$row['id']]['ans']; }
                unset($row);
            }
            return $s;
        }
        $id = (string)($in['id'] ?? '');
        if (!isset($g['players'][$id]) || !hash_equals($g['players'][$id]['token'], (string)($in['token'] ?? ''))) return ['phase' => $g['phase'], 'gone' => true];
        $p = $g['players'][$id];
        $mine = is_array($p['ans']) && isset($p['ans'][$qi]) ? $p['ans'][$qi] : null;
        $list = ranked($g);
        $me = null; foreach ($list as $row) if ($row['id'] === $id) $me = $row;
        $s['me'] = ['name' => $p['name'], 'score' => $p['score'], 'streak' => $p['streak'], 'rank' => $me['rank'], 'correct' => $p['correct'] ?? 0,
                    'answered' => $mine !== null, 'v' => $mine['v'] ?? null,
                    'ok' => $open ? ($mine['ok'] ?? false) : null, 'pts' => $open ? ($mine['pts'] ?? 0) : null];
        if (in_array($g['phase'], ['board', 'end'], true)) $s['top'] = array_map(function ($r) { return ['name' => $r['name'], 'score' => $r['score'], 'rank' => $r['rank']]; }, array_slice($list, 0, 5));
        return $s;
    }));
}

default:
    fail('Unknown action.');
}
