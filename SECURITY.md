# Security

Which Side? was written to be safe to run on ordinary school or college web hosting, but no website can promise it can never be broken into. This page says what the app protects, what it stores, and what you are responsible for as the person hosting it.

The software is provided as is, without any warranty, under the MIT licence. Copyright (c) 2026 Ken Odaro. Released 30 November 2026.

## What it stores

Everything lives in the `data` folder on your server:

- teacher usernames and password hashes (never the passwords themselves)
- the nickname each student types, their answers and their scores
- saved past games, and teachers' question sets (including any pictures uploaded)

Student names count as personal data. Saved games delete themselves after the time set in Settings (90 days unless you change it), and you can delete any game sooner from Past games. Check how long you're allowed to keep this kind of data with your school or college before using it with a class.

## What the app does to protect it

- First-time setup needs a setup code. The app writes a random one to `data/setup-code.php`, which only someone with access to the hosting files can read, and deletes it once the main teacher account exists.
- Teacher passwords are hashed with PHP's `password_hash` (bcrypt). Five wrong passwords for one account from one connection pauses login for that account for 10 minutes; 30 wrong passwords of any kind from one connection pauses it for everyone on that connection. Colleagues on the same college network aren't locked out by one person's mistakes. The response time doesn't reveal whether a username exists.
- Teacher logins use a server session cookie marked HttpOnly, SameSite=Lax and Secure on HTTPS. Logging out ends the session, removing a teacher account logs them out straight away, and changing a password logs that account out on every other device.
- Every teacher action is checked on the server: only the teacher who created a game can run it, teachers only see their own past games and question sets, and only the main teacher can add or remove accounts.
- The API only accepts POST requests from its own website, so another site can't trigger actions using a logged-in teacher's browser.
- Everything students or teachers type is escaped before it's shown on a page, and every page carries a Content-Security-Policy. CSV downloads neutralise anything that a spreadsheet could run as a formula.
- Correct answers to teachers' own questions never reach students' phones until the question has closed.
- Joining is rate-limited per connection, and repeated wrong PINs from one connection are blocked for a few minutes, so nobody can sweep through PINs or flood a lobby with fake players. The teacher can lock a game so no one else can join, and a name the teacher removes can't rejoin that game.
- Saved games are deleted automatically after 90 days by default. The main teacher can choose 30, 90 or 180 days, a year, or keep them until deleted. Students see how long results are kept on the join page.
- Uploaded pictures are checked to be real JPEG, PNG or WebP images (by their content, not just their name), limited in file size and to 4000 pixels each way, and served back with headers that stop a browser running anything inside them.
- The data folder is blocked from the web by `data/.htaccess`, and every data file is saved as a PHP file that exits at once, so it can't be downloaded even on servers that ignore `.htaccess`.
- PHP error messages are never shown to visitors.

## Your job as the host

1. Serve the site over HTTPS only.
2. Keep PHP on a supported version (8.1 or newer is best).
3. Create the main teacher account straight after uploading, using the code in `data/setup-code.php` (or set your own `SETUP_CODE` at the top of `api.php` before uploading).
4. Use strong, different passwords for each teacher account.
5. On Nginx, add a rule to deny the data folder, for example `location ^~ /data/ { deny all; }`.
6. Back up the `data` folder if you want to keep past games and question sets.

## Known limits

- Anyone with a game's 6-digit PIN can join that game. That's how students get in. Remove unwanted names, lock the game once the class is in, or click New PIN.
- Students' phones remember their place in a game in the browser's local storage, so a refresh keeps them in. That token only works for that one game.
- The built-in triangle levels are worked out on each phone, so a determined student who reads the page code could find the answer. Scores are for fun and checking understanding, not for formal assessment.

## How it was tested

Before release the app was run with 40 simulated students on separate connections answering five questions (1,260 requests, no errors, every answer counted), and with real phones and browsers for refreshing mid-question, losing Wi-Fi for a few seconds, closing and reopening the browser, and rejoining after being removed. It has also been used live with a class. Your hosting will be slower than the test server, so try it with a few phones before using it with a whole class for the first time.

## Reporting a problem

If you find a security problem, please tell the author privately (through GitHub) rather than posting it publicly, so it can be fixed first.
