# How to use Chat X-Ray

**English** · [Русский](ru/usage.md) · [Back to README](../README.md)

After [installing the extension](../README.md#install), open any live Twitch stream. If the page is already open, refresh it. The extension observes chat messages and the viewer count in the open tab.

## The first minutes: collecting data

Hover over the number next to the official viewer count below the stream. While there is not enough data, the tooltip shows collection progress, people who have chatted, messages, and the chat mode when it restricts participation.

![Viewer-count tooltip while data is being collected](images/usage/01-collecting.png)

The first provisional estimate appears no earlier than **one minute**, after at least five audience messages and two authors remain after filtering. A quiet chat may take longer. Collection continues towards a full **10-minute observation window**, after which the rolling window keeps updating.

In the example below, Twitch’s official count appears below the stream, with the extension’s approximate estimate beside it. Hover to see details, including the filtered chatter count, messages, and observation time. An early estimate is provisional and may change as more data arrives.

![Provisional viewer estimate after one minute of observation](images/usage/02-estimate.png)

The model assumes that 8–12.5% of viewers write in chat over 10 minutes. This is an **approximation**, not an exact count of real people or proof of inflated viewership: the extension cannot directly observe viewers who do not chat.

## Chat badges

The extension displays badges next to some authors. Hover over a badge to see the score and the reasons behind it.

**`BOT 30` and similar:** the score has reached the configured threshold and a behavioural signal, such as self-repetition, has been detected. The author is considered suspicious and excluded from the chatter count used for the audience estimate. The label is an automated assessment, not proof that a person is a bot.

![BOT badge and an explanation of its score](images/usage/03-bot-badge.png)

**A grey badge with a score and a question mark, such as `45?`:** the score has reached the threshold, but there is not yet sufficient behavioural evidence. The author remains included in the audience estimate; the label can change if new signals appear.

![Grey score badge awaiting behavioural evidence](images/usage/04-score-badge.png)

An **`ID`** badge can also appear when an author belongs to a dense group of nearby IDs; the badge alone does not mean that the author is suspicious. See [How the analysis works](algorithm.md#badges-and-scores) for details.

## Chat statistics and settings

The strip below **Stream Chat** shows the message rate, active authors, and the share of suspicious messages. Hover over it for a rolling-window summary of authors, suspicious accounts, messages, and other figures. The strip displays warnings for activity waves or a high share of suspicious authors. There are no current alerts in this example.

![Chat statistics strip and its open summary](images/usage/05-chat-summary.png)

The eye-shaped Chat X-Ray icon with a cross **to the right of Stream Chat** opens the extension settings. To hide the strip, open the settings and turn off **“Show the stats strip above chat”**. The viewer count and badges remain visible.
