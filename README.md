<img src="icon-192.png" alt="" width="72" align="right">

# Which Side?

A live classroom quiz for spotting the hypotenuse. Students scan a QR code, pick a name and answer on their phones. The board shows the question, the answers come in, and a leaderboard after every question keeps the room switched on.

I teach GCSE maths resit students at a further education college. Most of them have sat the exam at least once already, and Pythagoras falls apart for a lot of them before any calculating starts, because they can't reliably pick out the hypotenuse. I made this to check that one skill quickly, at the start of a lesson or between tasks, and it grew from there.

![The board: lobby with QR code, a question, the answer reveal and the leaderboard](docs/board.png)

## What students practise

The game targets one skill that GCSE Foundation questions on Pythagoras and trigonometry depend on: recognising the sides of a right-angled triangle in any orientation.

By the end of the six levels, students should be able to:

- find the right angle and name the side opposite it as the hypotenuse, however the triangle is turned or flipped
- explain that the hypotenuse is always the longest side, and use given lengths to find it when the diagram isn't to scale
- name sides by their end letters (PQ, XZ) the way exam papers do
- name the opposite and adjacent sides from a marked angle, ready for SOHCAHTOA
- spot the right-angled triangle inside a real situation (a ladder, a ramp, a kite string, a TV screen)
- use the angle sum of a triangle to decide whether a triangle is right-angled before looking for a hypotenuse

The past-games analysis shows which of these the class is still getting wrong, question by question, so you know what to reteach.

![On a student's phone: joining, answering and the result](docs/phones.png)

## What's in it

Six levels that build on each other, plus a mixed boss round:

1. Tap it: tap the hypotenuse on the triangle. Later questions add a dashed height line as a distraction.
2. Arrow check: an arrow points at a side. Is it the hypotenuse?
3. Hyp, opp or adj: name the side from a marked angle, ready for SOHCAHTOA.
4. Letters and lengths: sides named like PQ, some with no right-angle square, only lengths or "angle R = 90°".
5. Real life: ladders, wheelchair ramps, kites and TV screens.
6. Right-angled or not: no square marker, so students use the angle sum to decide whether there's a hypotenuse at all.

Every game gets harder as it goes: triangles start upright, then turn, flip and stretch. Questions are generated fresh each game, so students can't learn the answers off by heart.

Teachers can also write their own question sets with 2 to 4 answers, or true or false, and an optional picture per question. They play exactly like the built-in levels.

![Writing your own questions](docs/question-editor.png)

When a game runs:

- Faster correct answers score more (up to 1000 points), with a bonus for streaks.
- Lock the game once your class is in, so no one else can join. A name you remove can't rejoin.
- Autoplay can run question, answer and leaderboard on timers you set, so you can walk the room.
- A pop-out display window puts the QR code, questions and leaderboard on the projector while your laptop keeps the controls.
- Phones show a short message after each question: praise for streaks and quick answers, encouragement and a tip for students who are struggling.

Every finished game is saved. Past games shows class accuracy, the hardest question, the most common wrong answer and who joined but never answered. Each question is redrawn exactly as students saw it, with how many picked each option. You can download it all as a CSV.

![A past game, question by question](docs/past-game.png)

There's also `solo.html`, a single-player version students can use on their own. It doesn't need the server.

## Putting it on your own website

You need ordinary web hosting with PHP 7.4 or newer. There's no database to set up and nothing to install.

1. Download this repository (green Code button, then Download ZIP) and unzip it.
2. Upload everything to your web space: the root of a subdomain, or a folder such as `/whichside/`.
3. Make sure the `data` folder is writable by PHP (`chmod 775 data`, or on a VPS `sudo chown www-data:www-data data`).
4. Open the site. The first-time setup screen asks for a setup code: open `data/setup-code.php` in your hosting file manager to read it. Only someone with access to your hosting files can see it, so nobody else can claim the account. (Or set your own `SETUP_CODE` at the top of `api.php` before uploading.) This account becomes the main teacher, and it can add and remove colleagues in Settings.

If your site root already has an `.htaccess` file, copy the lines from this one into it instead of replacing it.

Then on the classroom PC: log in, pick a level, click Create game, and put the QR code on the board.

On Apache or LiteSpeed, `data/.htaccess` blocks web access to the data folder. On Nginx, add `location ^~ /data/ { deny all; }` (adjust the path to match your folder). The data files are also saved so that PHP refuses to serve them, as a second line of defence.

## Security

[SECURITY.md](SECURITY.md) explains what the app stores, how it's protected and what the person hosting it is responsible for. In short, first-time setup needs a code only the site owner can read, passwords are hashed, logins lock per account after repeated wrong passwords, every teacher action is checked on the server, joining and PIN guessing are rate-limited, everything typed is escaped before it's shown, the API only accepts requests from its own site, and the data folder can't be downloaded. No website can promise it's unbreakable, so please report any problem you find privately.

## Students' data

The game keeps the names students type, their answers and their scores. Saved games are deleted automatically after 90 days by default, and the main teacher can change that in Settings (30, 90 or 180 days, a year, or until deleted). Students see how long results are kept on the join page. Check with your school or college what you're allowed to keep before using it with a class, and let students use a nickname. Nothing in `data/` is ever committed to this repository.

## How it's built

Plain HTML, CSS and JavaScript with a small PHP API, `api.php`. Games live as JSON files, so it runs on cheap shared hosting. Phones and the board poll the server about once a second. In testing, 40 simulated students answering at once produced no errors, and it has been used live with a class. Each game shares a random seed, so every phone draws the same triangle without the server sending any pictures. The correct answer is only sent to phones after the question closes.

Icons are from [Phosphor Icons](https://phosphoricons.com/) (MIT). QR codes use [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT).

## Licence

Version 1.0, released 30 November 2026. Made by Ken Odaro. Copyright (c) 2026 Ken Odaro.

MIT licence: use it, change it, share it with your department. It's provided as is, without warranty. If you improve it, I'd love to hear about it.
