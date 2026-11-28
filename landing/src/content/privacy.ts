// Space Pocket: Surge privacy policy, copied word for word from the game's live policy
// (backend/convex/privacy.ts, served at https://proper-wren-41.convex.site/privacy).
// Keep the two in sync: when the game policy changes, update POLICY_UPDATED and PRIVACY_HTML together.
// Developer name and contact email are filled in (on the live page they come from Convex env vars).

export const POLICY_UPDATED = "November 24, 2026";

export const PRIVACY_HTML = `
<p>This policy explains what information the mobile game <b>Space Pocket: Surge</b> ("the game"), made by Dradron Studios,
collects, why, and the choices you have. The game is designed to collect as little as possible: you play without an
account, and we never ask for your name, email or phone number.</p>

<h2>Information we collect</h2>
<ul>
 <li><b>A random account ID</b> our server creates the first time your game goes online, and a public pilot ID
 derived from it that the leaderboard shows. They are not linked to your identity or your phone's hardware IDs.</li>
 <li><b>A login for each device</b>: a random secret stored on your device that lets the game sync your progress. Our
 server stores only a one-way hash of it, with when it was created and last used and the app's technical user-agent
 text (for example the engine version). A guest's login doesn't expire (it is the only way back to the pilot); a login of a
  pilot linked to Google expires and is deleted after 180 days unused. At most 5 are kept per player.</li>
 <li><b>If you choose to link a Google account</b> (optional, Settings): Google's account identifier for you and a
 masked form of your email (its first letter and domain, for example "a•••@gmail.com"), so you can restore your pilot
 on another device. We do not store your full email address, your name or any Google access tokens.</li>
 <li><b>Your player name</b>: a generated name such as "Pilot 4821", or a name you choose in Settings, and when you
 last changed it (a name can be changed once every 30 days). It is shown on the public leaderboard.</li>
 <li><b>Your flag (optional)</b>: the country you choose in Settings → Your flag, saved as a two-letter country code (for example "PH"), and when you last set it (your first change of flag is free, after that once every 30 days). It is shown next to your player name on the public leaderboards and used for the country leaderboards. The game may suggest a country from your phone's language and region setting; that suggestion stays on your device until you choose it. We never use your location to pick it.</li>
 <li><b>Game results</b> for each finished run: score, distance, duration, enemies defeated, bosses defeated, cycle,
 best combo, the upgrades you picked, the game version, and the time of the run.</li>
 <li><b>A backup of your game progress</b>: your orbs and Hangar items and ship designs, your Star Atlas, and your
 upgrade rerolls (how many you have, when the next one refills, and how many reward videos you watched today, so the
 daily limit and the timer carry over when you play on another device), and your Adventure (Nova Map) progress:
  stars and best times per mission, rewards claimed and your energy, your pilot level, whether you finished Flight
  School, each ship's Ship Core levels and ship skills, your daily login calendar (which days of the month you
  claimed, so a reinstall or another device continues the same calendar), your Cargo Hold (kept items, unopened
  capsules and ship boosts), your Upgrade Lab build and saved build names, and which intros and tips you have already
  seen.</li>
 <li><b>Bug reports and ideas you choose to send</b> (Settings → Feedback). A bug report: the kind of problem, what
  happened and how to make it happen again, in your words; the game adds the technical details we need to find the
  problem: the app version, your phone's model, operating system and graphics chip, the language, screen size and
  graphics setting, where in the game you were, the frame rate and memory use, and the last game errors. An idea: its
  topic and your idea in your words, with only the app version and language. Both are linked to your pilot so we can
  look at your game data when checking them.</li>
</ul>
<p>We do <b>not</b> collect your full email, real name, contacts, photos, precise location, advertising ID or device
identifiers on our server. The game has no in-game purchases. It shows optional video ads provided by Google (see "Ads"
below) and, if you allow it, sends anonymous gameplay statistics and crash reports to Google Firebase (see "Analytics
and crash reports" below); Google, not us, collects the information those services need.</p>
<p><b>Sharing a score</b> opens your phone's own share menu (or copies the text) with your score and a link to the game;
what you share and where is up to you, and the game sends nothing about it to our server.</p>
<p>Our hosting provider may process technical information such as your IP address when your device connects, to deliver
the service and protect it from abuse. We use a one-way hash of it only for short-lived rate limits and do not store it
with your game data.</p>

<h2>How we use it</h2>
<ul>
 <li>To save your progress online and keep it in sync with the copy on your device.</li>
 <li>To show leaderboards (all-time and weekly) with player names and scores.</li>
 <li>To detect cheating (for example impossible scores) and keep leaderboards fair.</li>
 <li>To understand and improve game balance, using game results and, if you allow it, anonymous gameplay statistics.</li>
 <li>To find and fix crashes and errors, using crash reports (if you allow them).</li>
 <li>To look into the problems you report and the ideas you send, using your feedback.</li>
</ul>
<p>We do not sell your information, use it for advertising, or share it with third parties for their own purposes.
Our server never sends your game data to advertisers.</p>

<h2>Ads (Google AdMob)</h2>
<p>The game shows <b>optional rewarded video ads</b> (you choose to watch one to get a reward, for example an extra
upgrade reroll, bonus orbs or one continue when your ship is shot down; you can always skip the offer). There are
no banner ads and no forced full-screen ads. The ads are
provided by <b>Google AdMob</b> (Google LLC / Google Ireland Limited). When an ad is loaded or shown, Google's software
in the game may collect and process, directly from your device:</p>
<ul>
 <li>your device's <b>advertising ID</b> (a resettable ID provided by Android) and app-set ID;</li>
 <li>device and app information (model, operating system, language, app version) and your <b>IP address</b>, from which
 an approximate location (for example country) may be derived;</li>
 <li>information about the ads you see and interact with (impressions, clicks, whether a video was completed).</li>
</ul>
<p>Google uses this to show and measure ads, limit how often you see the same ad, and prevent fraud, and - where you
allow it - to show personalised ads. How Google uses this information is described at
<a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a> and in
<a href="https://policies.google.com/privacy">Google's Privacy Policy</a>. We only learn whether you finished a reward
video so the game can give you its reward (and count it toward the daily limit, kept with your progress backup);
we do not receive your advertising ID.</p>
<ul>
 <li><b>Consent (EEA, UK and Switzerland)</b>: the game asks for your consent through Google's consent message before
 ads are personalised. You can change your choice at any time in Settings → <b>Ad privacy options</b>. Without
 consent, Google may still show non-personalised (limited) ads.</li>
 <li><b>Everywhere</b>: you can reset or delete your advertising ID, or opt out of personalised ads, in your device
 settings (Settings → Google → Ads, or Settings → Privacy → Ads, depending on your device).</li>
</ul>

<h2>Analytics and crash reports (Google Firebase)</h2>
<p>To see how the game is played and to fix crashes, the game uses <b>Google Analytics for Firebase</b> and
<b>Firebase Crashlytics</b> (Google LLC / Google Ireland Limited). They start <b>switched off</b> and turn on only
after Google's consent message has been answered, or where it isn't needed. In the EEA, UK and Switzerland, Google
Analytics runs in a restricted mode for everyone: it does not store analytics identifiers on your device and sends only
limited, cookieless signals. Crash reports help us keep the game working (our legitimate interest). Everywhere you can turn analytics and crash reports off at any time in Settings → <b>Share usage data</b>.</p>
<p>When they are on, Google's software in the game may collect and process, directly from your device:</p>
<ul>
 <li><b>gameplay events</b>: for example a run starting or ending (mode, score, distance, time played, enemies and
 bosses defeated, level reached), boss fights and their phases, upgrades picked, missions finished, pilot levels,
 Hangar items bought with in-game orbs, tutorial steps, and whether a reward video was shown and finished;</li>
 <li>an app-instance ID (a random ID that Firebase creates for this installation, reset when you reinstall), session
 information (when and how long the game is opened), and device and app information (model, operating system,
 language, app version);</li>
 <li>your <b>IP address</b>, from which an <b>approximate location</b> (country, region or city) is derived; Google does not
 store the IP address for Analytics, and no precise (GPS) location is collected;</li>
 <li><b>crash reports</b>: what the game was doing when it crashed or hit an error (technical logs and the last boss
 fought), the device's state at the time (for example free memory) and the app version.</li>
</ul>
<p>These events never contain your name, email, player name, Google account or account ID. We use them only to
understand and improve the game; they are not used for advertising. How Google handles this information is described in
<a href="https://firebase.google.com/support/privacy">Firebase's privacy information</a> and in
<a href="https://policies.google.com/privacy">Google's Privacy Policy</a>. Analytics events are kept by Google for the
retention period set for the project (at most 14 months); crash reports are kept for 90 days.</p>

<h2>Where it is stored</h2>
<p>Your progress is first saved on your device. When you are online it is sent over an encrypted connection (HTTPS) to
our game server, hosted by Convex (convex.dev), which stores it on our behalf. The game is distributed through Google
Play, which has its own privacy policy. Ad data is handled by Google AdMob, and analytics and crash reports by Google
Firebase, as described above.</p>

<h2>How long we keep it</h2>
<p>We keep your player profile, game results and leaderboard entries until you delete your account (see below).
Bug reports and ideas are deleted 90 days after you send them (or with your account).</p>

<h2>Your choices and rights</h2>
<ul>
 <li><b>Change your name</b> in Settings (once every 30 days; a rename costs in-game orbs, never real money).</li>
 <li><b>Remove or hide your flag</b> at any time in Settings → Your flag. <b>No flag</b> deletes your country from our
  server; turning off "Show my flag on leaderboards" only takes it off the leaderboards (it stays saved with your
  pilot so you can show it again, until you pick No flag or delete your account).</li>
 <li><b>Turn off analytics and crash reports</b> at any time in Settings → Share usage data. In the EEA, UK and
 Switzerland you can change your ads choices in Settings → Ad privacy options.</li>
 <li><b>Delete your account in the game</b>: Settings → Delete account (needs an internet connection; a linked pilot
 asks you to sign in with that Google account first). Your pilot is hidden at once (off the leaderboards, nothing more
 is saved online) and deleted for good <b>30 days later</b>: your profile, logins, linked Google account, game results,
 leaderboard entries, progress backup, bug reports and ideas are removed from our server, and the data on your device is reset. You can
 cancel in Settings during those 30 days (a linked pilot also by signing in with Google on any device). We keep only a
 record that the one-time link bonus was paid to that Google account identifier, so it can't be claimed twice.</li>
 <li><b>Delete without the game</b> (for example after uninstalling): email <a href="mailto:support@dradron.com">support@dradron.com</a> with the subject
 "Delete my data" and the player name shown in the game. We delete your data within 30 days.</li>
 <li><b>Access</b>: you may ask for a copy of the data linked to your pilot (send your player name) at the same address.</li>
 <li>Uninstalling the game deletes the copy saved on your device.</li>
</ul>

<h2>Children</h2>
<p>The game is not directed at children under 13, and we do not knowingly collect personal information from them.
Ads in the game are not designed for children.
If you believe a child has provided information through the game, contact us and we will delete it.</p>

<h2>Security</h2>
<p>Data is sent only over HTTPS. Credentials are stored as one-way hashes, and access to the server is restricted.
No method of transmission or storage is completely secure, but we take reasonable measures to protect your data.</p>

<h2>Changes</h2>
<p>If this policy changes, we will update the date above. Significant changes will also be noted in the game or on its
store page.</p>

<h2>Contact</h2>
<p>Questions about this policy: <a href="mailto:support@dradron.com">support@dradron.com</a>.</p>
`;
