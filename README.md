# Languini

A mobile-friendly web app for learning Ukrainian vocabulary. Upload a word list, group words into sets, and study them with flashcards and three games. It installs to a phone's home screen like an app and works as a static site on GitHub Pages.

- **Live site:** https://lauramuntyanpersonal.github.io/languini/
- **Repository:** https://github.com/lauramuntyanpersonal/languini

> This repository is public. Never commit secret keys. See [Keys and secrets](#keys-and-secrets) for where each one lives.

## Contents

1. [What it does](#what-it-does)
2. [How it is put together](#how-it-is-put-together)
3. [Project files](#project-files)
4. [Keys and secrets](#keys-and-secrets)
5. [Data and storage](#data-and-storage)
6. [Word file formats](#word-file-formats)
7. [The games](#the-games)
8. [Sync and accounts](#sync-and-accounts)
9. [AI paragraph game (Supabase Edge Function)](#ai-paragraph-game-supabase-edge-function)
10. [Pronunciation audio](#pronunciation-audio)
11. [Deployment](#deployment)
12. [Releasing an update](#releasing-an-update)
13. [Installing on a phone](#installing-on-a-phone)
14. [Setting up from scratch](#setting-up-from-scratch)
15. [Legacy Flask version](#legacy-flask-version)
16. [Known limitations](#known-limitations)
17. [Troubleshooting](#troubleshooting)

## What it does

- **Words tab:** every word you have uploaded, sortable, with manual add, edit and delete. Swipe a word left to reveal **Edit** and **Delete**. Edit changes its meaning, example sentence, sentence translation or note (for example noun, pronoun or verb), and the change also applies to every set that contains the word. Or tap **Select** to tick several words (or **Select all**) and delete them together.
- **Sets tab:** groups of words you study together. Sets can be built by hand or by splitting the word bank into chunks. Swipe a set left to reveal **Edit** and **Delete**. Both creating a set (**Add set**) and editing one show every word in your word bank with the sets it is already in, and the words that are in no set are listed first so you can see which ones still need a home. In the editor, tick the words that belong to the set and untick the ones to remove (they stay in your word bank), change the name, then **Save changes**. Adding words restarts the saved game progress for that set, since it was built for the old list.
- **Settings tab (bottom right):** your **user** (pick a username to sync words and progress between devices), **Update app**, and **Upload words** (import a CSV or JSON file, choose which rows to keep, and turn them into a set).
- **Study mode:** flip flashcards, with audio pronunciation (a Gemini AI voice for Ukrainian, the device voice for English). Use **Previous** and **Next** to move through the cards.
- **Games:** word writing, an AI-generated fill-in-the-blanks paragraph, and a timed word-matching game.
- **Update app:** in Settings; clears cached files and reloads the latest version.

## How it is put together

There is no build step and no framework. The site is plain HTML, CSS and JavaScript served as static files.

```
Browser (GitHub Pages)
  index.html + style.css + app.js     the whole app
  localStorage                        words, sets, progress, username (per device)
        |
        |--- REST calls ---> Supabase database (table flashcards_users)   cloud sync
        |
        |--- POST ---------> Supabase Edge Function validate-conjugation
                                  |
                                  +--> Google Gemini API                  AI paragraphs
        |
        |--- POST ---------> Supabase Edge Function validate-conjugation (mode speak)
                                  |
                                  +--> Google Gemini text-to-speech        Ukrainian pronunciation
```

Everything is stored in the browser first. The cloud copy is a backup and the way to move between devices. If the cloud is unreachable, the app still works from local data.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html` | The single page of the app: all tabs, study views and game screens, plus the update checker script. |
| `app.js` | All app logic: parsing uploads, storage, sync, sets, flashcards and the three games. |
| `style.css` | All styling. |
| `config.js` | Public Supabase address and public anon key (see [Keys and secrets](#keys-and-secrets)). |
| `sw.js` | Service worker script for offline caching. Currently switched off: the page unregisters service workers on load and nothing registers this one. |
| `manifest.webmanifest` | Makes the site installable: name, colors and icons. |
| `icon-192.png`, `icon-512.png`, `logo.png` | App icons and logo. |
| `version.txt` | Version stamp. Changing it makes open copies reload with the new files (see [Releasing an update](#releasing-an-update)). |
| `supabase-schema.sql` | SQL that creates the cloud sync table. Run once in Supabase. |
| `supabase-audio-bucket.sql` | SQL that creates the public storage bucket for pronunciation clips. Run once in Supabase. |
| `supabase/functions/validate-conjugation/index.ts` | Edge Function that talks to Google Gemini: AI paragraphs, translation and Ukrainian pronunciation audio. |
| `.github/workflows/static.yml` | GitHub Action that deploys the site to GitHub Pages on every push to `main`. |
| `app.py`, `requirements.txt`, `templates/`, `static/`, `data/` | Older Flask version of the app. Not used by the live site. See [Legacy Flask version](#legacy-flask-version). |

## Keys and secrets

There are three credentials involved. Only one is truly secret.

| Credential | Where it is stored | Secret? |
| --- | --- | --- |
| **Supabase project URL** (`supabaseUrl`) | `config.js`, committed to the repo | No. It is just an address. |
| **Supabase anon (public) key** (`supabaseAnonKey`) | `config.js`, committed to the repo | No. It is designed to be public, but it only stays safe if database rules limit what it can do. See [Known limitations](#known-limitations). |
| **Gemini API key** (`GEMINI_API_KEY`) | Supabase Edge Function secrets, set in the Supabase dashboard or with the CLI. Never in this repo. | **Yes.** |

Notes:

- The Gemini key is read inside the Edge Function with `Deno.env.get("GEMINI_API_KEY")`. The browser never sees it. The browser only calls the Edge Function with the public anon key.
- To set or change it: Supabase dashboard, then Edge Functions, then Secrets. Or from a terminal: `supabase secrets set GEMINI_API_KEY=your-key-here`. Get a Gemini key from Google AI Studio.
- If a secret key is ever committed by accident, revoke it right away in the provider's dashboard and create a new one. Deleting it from the repo is not enough, because it stays in git history.
- There is no `.env` file. The Flask version only reads an optional `PORT` environment variable.
- GitHub Pages needs no keys. The deploy workflow uses GitHub's built-in permissions.

## Data and storage

Data lives in two places.

**1. Browser `localStorage` (per device, per web address).** Keys are namespaced by username, so several people can use one browser:

| Key prefix | Contents |
| --- | --- |
| `ukrainian-flashcards-username-v1` | The chosen username (`default` means none set). |
| `ukrainian-flashcards-word-bank-v1` | All words. |
| `ukrainian-flashcards-sets-v1` | All sets. |
| `ukrainian-flashcards-context-progress-v1` | Progress in the word writing game. |
| `ukrainian-flashcards-conjugation-used-v1` | Which words the AI paragraph game has already used. |
| `ukrainian-flashcards-smash-high-score-v1` | Best time in the matching game. |
| `ukrainian-flashcards-smash-scores-v1` | Matching game leaderboard, per set. |
| `ukrainian-flashcards-game-state-v1` | Where each game was left, per set (flashcards, matching game, Listening Match, Listening Scramble, Long Test). |
| `ukrainian-flashcards-conjugation-history-v1` | Paragraphs made by Conjugation Station (and the Listening Scramble game), per set, newest 30. |
| `ukrainian-flashcards-word-sort-v1` | Word list sort preference. |
| `ukrainian-flashcards-version` | Last seen `version.txt` value. |

Pronunciation clips live separately: on the server in the Supabase Storage bucket `pronunciations`, and as copies in the browser's IndexedDB database `languini-audio` (see [Pronunciation audio](#pronunciation-audio)). The **Update app** button does not clear them.

The old project name is kept in these keys on purpose. Renaming them would make every existing user lose their local data.

Because storage is tied to the web address, changing the site address (for example renaming the GitHub repository) starts every device with empty local data until it syncs from the cloud.

**2. Supabase table `flashcards_users`.** One row per username:

| Column | Type | Meaning |
| --- | --- | --- |
| `username` | text, primary key | The account name. |
| `data` | jsonb | `{ words, sets, contextProgress, conjugationUsedWords, smashScores }` |
| `updated_at` | timestamptz | Set automatically by a trigger on every update. |

The table is created by `supabase-schema.sql`.

## Word file formats

Upload a `.csv` or `.json` file in Settings, under Upload words. Column names are matched loosely (for example `front`, `ukrainian`, `word` or `term` all work for the Ukrainian side).

### CSV

```csv
front,back,phrase,phrase_translation,note
привіт,hello,Привіт! Як справи?,Hi! How are you?,common greeting
```

### JSON

```json
[
  {
    "front": "привіт",
    "back": "hello",
    "phrase": "Привіт! Як справи?",
    "phrase_translation": "Hi! How are you?",
    "note": "common greeting"
  }
]
```

| Field | Meaning |
| --- | --- |
| `front` | The Ukrainian word. |
| `back` | The English meaning. |
| `phrase` | An example sentence using the word. |
| `phrase_translation` | English translation of the sentence. |
| `note` | Optional extra note. |

Duplicates are merged when you upload more words later.

## The games

Open a set and pick a mode. Every game shows its progress: a counter in the top corner (context word, Long Test and Conjugation Station), "Round 3 of 10" (matching games), "Sentence 2 of 5" (Listening Scramble) or "Card 12 of 50" with a bar (flashcards). Flashcards, the context game, the matching game, Listening Match, Listening Scramble and Long Test remember where you stopped, per set, on the device you are using, so going back to the menu and returning picks up where you left off. A game left part-way shows "Resume" on its button (nothing is shown once it is finished). To restart, open the game and choose **Settings**, then **Start over**.

- **Study:** flashcards. Tap to flip, tap the speaker to hear the word, and use **Previous** and **Next** to move. A line and bar at the top show "Card 12 of 50". After flipping a card, tap **Got it** or **Still learning** to rate it. At the end you see how many you knew, a list of the words you marked "still learning", and a **Review N words again** button that starts a new round with only those words (and repeats until you know them all). The Ukrainian side is spoken by a Gemini AI voice (see [Pronunciation audio](#pronunciation-audio)); the English side uses the device's own voice.
- **Word writing:** you see the English meaning and an example sentence, and type the Ukrainian word. Wrong words are re-queued so you see them again. The score only counts the first time you answer each word, so it can never be higher than the number of words, and the results list the words you missed in that first round.
- **AI paragraph (fill in the blanks):** the app sends up to 5 words from the set to the Edge Function, which asks Gemini to write a very short Ukrainian paragraph (2 to 4 short sentences) with a blank for each word. You type the correct inflected or conjugated form in each blank. Answers are checked in the browser against the answer and alternatives Gemini returned. The English translation is requested (using `translate`) only the first time you tap the English button. Words already used are skipped until the whole set has been covered. Each paragraph it makes is also quietly saved as history (per set) so Listening Scramble can reuse it; the game itself works as before.
- **Listening Match:** like Smash the Match, but you hear the Ukrainian word and cannot see it. Tap its English meaning in the grid of tiles (10 different words per game). Tiles show only the first meaning of a word (text before the first comma, semicolon or slash), to keep them uncluttered. Smash the Match does the same for English text. You can tap an answer at any time without waiting for the sound to finish; the clock starts when the word starts playing (or on your first tap), and each wrong tap adds 2 seconds. The word is read by the Gemini voice and uses the same saved word clips as the flashcards.
- **Listening Scramble:** you hear a Ukrainian sentence and tap its words, which are shuffled, into the right order, then **Check**. The words are locked until the whole sentence has played once (if the sound cannot be loaded they unlock anyway so the game is never stuck). Red words are in the wrong place; after two wrong checks the answer is shown. When a sentence is finished, its English meaning is shown underneath (one small AI translation request per sentence, then kept on the device). A game is 5 sentences and the score counts first-try answers. The sentences come from paragraphs Conjugation Station made earlier (with the blanks filled in), so no new AI request is needed. Only if there are not enough saved sentences does it ask the AI for another paragraph (without touching Conjugation Station's word tracking). The sentence is read out by the Gemini voice (see [Pronunciation audio](#pronunciation-audio)); each distinct sentence is generated once, shared across devices and saved on the device, and counts towards Google's daily limit on voice requests.
- **Long Test:** the hardest level. It plays exactly like the word writing game (same screen, same re-queued mistakes, first-try score and results) but the example sentence is replaced by a short prompt: you only see the English meaning and type the Ukrainian word. The screen is the context game's own, so the keyboard layout is identical. A small counter such as "12 / 50" sits in the top corner of the card (it grows if you miss words, because missed words come back). Its progress is kept on this device.
- **Matching (smash) game:** 10 rounds, each with a different word (no repeats within a game, and it prefers words that were not in your previous game). You get a word in English or Ukrainian (toggle in settings) and tap the matching word in a grid of choices. The score is your total time plus 2 seconds for every wrong tap. Each finished game goes on a **leaderboard** for that set (your 10 best times), shown on the results screen and synced between your devices.

## Sync and accounts

There are no passwords. A "username" is just the name of a row in the `flashcards_users` table.

1. Open Settings and tap your user (the account button) to enter a username. Only letters, numbers, `-` and `_` are kept.
2. The app looks for a cloud row with that name.
   - **Found:** the cloud data replaces what is on the device.
   - **Not found:** the app creates the row from whatever is on the device.
3. After that, every change (adding words, editing sets, finishing a game) is pushed to the cloud automatically. "Sync now" in the account pop-up (open Settings and tap your user) pulls the latest cloud data on demand. The app also pulls from the cloud automatically every time it opens or reloads, so tapping **Update app** in Settings has the same effect.

Anyone who types the same username gets the same data, so pick something hard to guess. See [Known limitations](#known-limitations).

## AI paragraph game (Supabase Edge Function)

`supabase/functions/validate-conjugation/index.ts` is a Deno function that wraps the Google Gemini API (model `gemini-3.6-flash`, JSON output, temperature 0.3, thinking set to minimal and output capped, to keep cost low) for the paragraph game, and the Gemini text-to-speech model `gemini-3.8-flash-tts` for pronunciation. It accepts a JSON `POST` with a `mode`:

| `mode` | Input | Output |
| --- | --- | --- |
| `generate` | `words`: up to 5 items of `{ infinitive, meaning, context }` | `{ paragraph, blanks: [{ index, infinitive, answer, alternatives }] }` |
| `translate` | `paragraph` | `{ translation }` |
| `speak` | `text`: up to 200 characters | `{ audio, mimeType }`: a base64 WAV clip (24 kHz, mono). Returns the stored clip, or generates and stores it. |
| `prepare` | `words`: up to 100 texts | `{ ready, queued }`: which words already have a stored clip, and which are being generated in the background |
| anything else | `sentence`, `infinitive`, `typedAnswer`, `grammar` | `{ correct, correctedAnswer, explanation, grammarNote, confidence }` |

The current app uses `generate`, `translate`, `speak` and `prepare`. Each costs a fraction of a cent, and the prompt is kept short for that reason. The last mode (AI answer validation) is still in the function but the browser now checks answers itself.

Requests from the app go to `<supabaseUrl>/functions/v1/validate-conjugation`, sending the public anon key in the `apikey` and `Authorization` headers.

To deploy or update it, install the Supabase CLI, then:

```bash
supabase login
supabase link --project-ref <your-project-ref>
supabase secrets set GEMINI_API_KEY=<your-gemini-key>
supabase functions deploy validate-conjugation
```

If the function returns `GEMINI_API_KEY is not configured`, the secret is missing. Errors from Gemini come back to the browser as `{ "error": "..." }` with HTTP 500.

## Pronunciation audio

The speaker button (**Hear it**) on a flashcard works like this:

- **Ukrainian side:** a Gemini text-to-speech voice (`gemini-3.8-flash-tts`, voice `Sulafat`, a clear and unhurried style, told to speak Ukrainian and not Russian since the model guesses the language from the text). **English side:** the device's built-in voice, which sounds fine for English.
- **Generated on the server, in the background:** when the app opens, and whenever words change (upload, Add word, editing a word's Ukrainian text, syncing from the cloud), it sends the words that have no clip yet to the Edge Function (`prepare` mode). The function replies straight away and carries on generating the clips on the server, six at a time, so it keeps going **even if you close the app or your phone sleeps**. Opening a set asks for that set's words first.
- **Shared by every device:** each clip is stored once in a public Supabase Storage bucket called `pronunciations` (named by a hash of the word text). A second device or a re-install downloads the same clip and never pays for it again.
- **Saved on the device:** the first time a word is needed (or when you open its set), the app downloads the clip, which is a small file from Supabase's storage, and keeps a copy in the browser's IndexedDB (`languini-audio`). After that, playing it is instant and works offline. Clearing the site's data removes the copies; they are downloaded again for free.
- **Progress line:** the Words tab shows "Preparing pronunciation audio on the server: 120 of 480 ready. You can close the app." and then "all 480 words are ready". While the app is open it checks again every 45 seconds. If the audio service cannot be reached it says so and tries again next time you open the app.
- **If a clip is not ready yet:** tapping the speaker for a word the server has not finished (for example one you just added) generates it on the spot (`speak` mode) and the button briefly shows "Loading...".
- **No device-voice fallback for Ukrainian:** if the cloud voice cannot be loaded (offline, out of credit, an error), the speaker button shows "Could not load, tap to retry" instead of switching to the poorer built-in voice, so a word never sounds different from one tap to the next. If the browser blocks playback, it shows "Tap again to play" and the next tap plays the saved clip.
- **Cost:** about 25 audio tokens per second of audio at $9 per 1M tokens until 31 Dec 2026 ($18 from 1 Jan 2027), so roughly $0.0003 per word, paid once per word for all devices together. A 500-word list costs about $0.15.
- **Why not only the device voice:** Safari on iPhone only passes the low-quality "compact" voice to websites, even when a better Enhanced voice is installed, so the built-in Ukrainian voice sounds poor.

One-time setup: run `supabase-audio-bucket.sql` in the Supabase SQL editor to create the storage bucket, then redeploy the Edge Function (`supabase functions deploy validate-conjugation`). The function uses the project's own service key, which Supabase provides to Edge Functions automatically; nothing extra goes in the repo.

Not yet confirmed: Google's documentation does not list Ukrainian in the model's language table, although the model detects the input language automatically. If the pronunciation sounds wrong, that is the likely cause.

To change the voice or style, edit `TTS_VOICE` and the `style` text in `supabase/functions/validate-conjugation/index.ts`, bump `TTS_CACHE_VERSION` there and `AUDIO_CACHE_VERSION` in `app.js` to the same new value (for example `v2`), and redeploy. New clips are then generated with the new voice; the old ones stay in storage unused.

## Deployment

The site is hosted on GitHub Pages and deploys automatically.

- Every push to `main` runs `.github/workflows/static.yml`, which uploads the whole repository and publishes it.
- In the GitHub repository, Settings, then Pages, the source must be set to **GitHub Actions**.
- There is nothing to build. Changing a file and pushing is enough.
- The address has the form `https://<username>.github.io/<repository-name>/`, so renaming the repository changes the address and breaks old home-screen shortcuts.

## Releasing an update

Phones can keep a stale copy of the app, so updates need a nudge:

1. Edit `version.txt` to any new value (the current format is `YYYYMMDD-N`).
2. In `index.html`, change the `?v=...` suffix on the `manifest`, icon, `style.css` and `app.js` links to the same value. This makes browsers fetch fresh files instead of reusing cached ones.
3. Push to `main`.

When the app opens, it fetches `version.txt` without caching. If the value differs from the one it last saw, the page reloads itself with the new files.

The **Update app** button in Settings does a manual hard refresh: it deletes cached files, removes any service workers, and reloads.

`sw.js` and `static/sw.js` are not in use. If you ever turn the service worker back on, bump `CACHE_NAME` in `sw.js` whenever the cached file list changes.

## Installing on a phone

- **iPhone (Safari only):** open the site, tap Share, then Add to Home Screen.
- **Android (Chrome):** open the site, tap the menu, then Add to Home screen or Install app.

An installed copy has its own storage on the phone. Removing the icon removes its local data, so make sure your data is synced first.

## Setting up from scratch

To run your own copy:

1. **Copy the code.** Fork or clone this repository.
2. **Create a Supabase project** at supabase.com.
3. **Create the table and the audio bucket.** In the Supabase SQL editor, run the contents of `supabase-schema.sql`, then `supabase-audio-bucket.sql`.
4. **Update `config.js`** with your project's URL and anon key (Supabase dashboard, then Project Settings, then API).
5. **Get a Gemini API key** from Google AI Studio, then deploy the Edge Function with the commands in [AI paragraph game](#ai-paragraph-game-supabase-edge-function).
6. **Turn on GitHub Pages:** repository Settings, then Pages, then set Source to GitHub Actions.
7. **Push to `main`.** The workflow publishes the site.

To try it locally without deploying, serve the folder with any static server, for example `python3 -m http.server 8000`, then open http://localhost:8000. Serving it this way is more reliable than opening `index.html` straight from disk.

## Legacy Flask version

Before the static version, the app was a small Flask server. Those files are still in the repo but the live site does not use them:

- `app.py`: Flask app that stores sets in `data/sets.json` and imports CSV or JSON uploads.
- `templates/` and `static/`: the Flask pages and their assets.
- `requirements.txt`: `Flask` and `gunicorn`.

To run it locally:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

It listens on port 5001 by default, or on the `PORT` environment variable.

## Known limitations

- **Open database access.** The `flashcards_users` table has a Row Level Security policy that allows everyone to read and write every row, because the app has no real login. Anyone who knows or guesses a username can read or overwrite that user's data, and anyone with the public anon key can list all rows. Do not store anything private. To fix this properly, add Supabase Auth and restrict the policy to the signed-in user.
- **Public Edge Function.** Anyone who has the public anon key can call the AI function (paragraphs, translations and pronunciation), which spends the Gemini quota. Watch usage in Google AI Studio and set a spending limit there.
- **The free Supabase project pauses itself.** Free Supabase projects are paused after about a week without activity. While paused, sync and the AI paragraph game fail and the project address stops responding, so it can look as if the project was deleted. Restore it from the Supabase dashboard (Restore project); the data is kept. Opening the app and syncing at least once a week prevents the pause.
- **Last write wins.** If two devices change data at the same time, the later sync overwrites the earlier one.
- **Storage is per web address.** Moving the site or renaming the repository starts devices with empty local data.
- **Pronunciation needs the Edge Function and Gemini credit.** If either is unavailable, Ukrainian words without a saved clip cannot be played (the English side still uses the device voice). The old Google Translate audio endpoint stopped working (it now returns 404), so it was removed.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Words are missing after switching address or device | Open the account screen, enter the same username, and tap Sync now. If nothing comes back, the cloud row may not exist, or the Supabase project is unreachable. |
| Sync says "Failed to fetch", or the project address does not respond | The Supabase project is most likely paused (see [Known limitations](#known-limitations)). Open the Supabase dashboard and press Restore. It may also be deleted, or the URL in `config.js` is wrong. Check the project in the Supabase dashboard. |
| "Cloud read failed (401/403)" or "Cloud save failed" | The anon key in `config.js` is wrong, or the table or its policy is missing. Re-run `supabase-schema.sql`. |
| AI paragraph game errors | Check that the function is deployed and `GEMINI_API_KEY` is set. Look at the function logs in the Supabase dashboard. |
| Installed app shows an old version | Change `version.txt` and the `?v=` suffixes in `index.html`, push, then reopen the app. Or tap **Update app** in Settings. |
| No audio, or the speaker button says "Could not load, tap to retry" | Check the phone is not on silent and is online. If it keeps failing, check that the Edge Function is deployed with the `speak` and `prepare` modes, that `supabase-audio-bucket.sql` was run, that `GEMINI_API_KEY` is set, and that your Gemini credit is not used up. Check the function logs in the Supabase dashboard. |
