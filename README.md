# Chat X-Ray for Twitch

![Chat X-Ray — local chat analysis for Twitch](docs/chat-x-ray-banner.jpg)

**English** · [Русский](README.ru.md)

Chat X-Ray flags suspicious accounts in Twitch chat and estimates the audience from chat activity. Everything runs in your browser. Available in English and Russian for Chrome, Edge, Opera, and Firefox.

Safari is not currently supported.

> Not affiliated with Twitch Interactive, Inc.

## What you see

- **Badges.** `BOT 65` flags a suspicious author, `35?` shows points without a behavioural signal, and `ID` marks a member of a dense ID group. Hover for details.
- **Chat filter.** Near-duplicates, pastes and character floods from the last
  15 minutes are muted or hidden if you want.
- **Viewer estimate.** An estimated audience size appears next to Twitch’s official count.

- **Chat activity.** The first message shows the unique chatter count. The viewer range appears when enough activity has been observed.
- **Red warnings.** The viewer counter flags waves, low chat activity and viewer-count anomalies. The chat bar separately flags waves and a high share of suspicious authors.
- **Session export.** Optional JSON of everything seen this session.

## Quick start

1. Install the extension — steps below.
2. After the first audience message, the chatter count appears in parentheses, for example (33). Hover to see collection progress, message totals and stream events.
3. The estimate appears after one minute of observation, five audience messages and two chatters after filtering.

After a break of up to two minutes, the calculation resumes from the saved window for the same broadcast. Time away is excluded. After a longer break, the previous compatible estimate and its age remain visible until a fresh range is ready.

## Install

1. Open **[Releases](https://github.com/NOHOMOXD/chat-x-ray/releases)** and download the latest
   `chat-x-ray-vX.Y.Z-chrome-opera.zip` (Chrome, Edge, Opera) or
   `chat-x-ray-vX.Y.Z-firefox.zip` (Firefox).
2. Unzip it into a folder you keep.
3. Load it:
   ```text
   Chrome / Edge / Opera   chrome://extensions  → Developer mode → Load unpacked → that folder
   Firefox 140+            about:debugging#/runtime/this-firefox → Load Temporary Add-on → manifest.json
   ```
   A Firefox temporary add-on disappears on restart — use the signed `.xpi` if
   the release has one.
4. Open any Twitch channel.


Building from source is for development only: [Development](docs/development.md).

## Settings

Open Chat X-Ray settings with its icon in the Twitch chat header or on the extension settings page.

- What to do with flagged accounts: keep, mute or hide.
- What the chat filter does with repeats: keep, mute or hide.
- Bot threshold (default **30**), chat bar, viewer counter, session recording,
  account-age check, interface language.

## Your data

One permission, `storage`. The account-age check is enabled by default and
requests creation dates from Twitch for eligible accounts. It can be disabled:
[Privacy](docs/privacy.md).

## Docs

| Page | Contents |
| --- | --- |
| [How to use](docs/usage.md) | Data collection, viewer estimate, badges and chat statistics |
| [How the analysis works](docs/algorithm.md) | Signs, chat filter, viewer estimate, limits |
| [Privacy](docs/privacy.md) | Permissions, stored data, the optional lookup |
| [Install and updates](docs/distribution.md) | Per-browser steps and updates |
| [Optional Twitch data](docs/twitch-api-options.md) | What the Twitch APIs could add |

## License and branding

The [Chat X-Ray Source-Available License v1.0](LICENSE) allows local use, including on monetized streams. Users may save and share their own statistics.

You may publish a fork. At first publication, notify NOHOMOXD with a link to the public source. Use a distinct name and icon, credit the official project, and provide the source and build instructions for each released version. Sales of the software or paid access to it, advertising in derivatives, centralized collection of viewer data, and sales of viewer data or analytics are prohibited.

See the [third-party notices](THIRD_PARTY_NOTICES.txt) and [contribution terms](CONTRIBUTING.md).
