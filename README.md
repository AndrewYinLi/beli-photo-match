# Beli Photo Match

Turn iPhone meal photos into restaurant names, addresses and Google Maps links for Beli.

## Set up once

### 1. Install the iPhone Shortcut

[**Download BeliMatch.shortcut**](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/BeliMatch.shortcut) in Safari. Open it in **Files → Downloads** and tap **Add Shortcut**. If the editor opens, tap **‹** to go back.

<a href="https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/BeliMatch.shortcut"><img src="docs/install.png" alt="Open the orange BeliMatch.shortcut file and tap the blue Add Shortcut button." width="620"></a>

### 2. Install the ChatGPT plugin

[**Download beli-photo-match.zip**](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/beli-photo-match.zip). Keep it zipped. In [ChatGPT Plugins](https://chatgpt.com/plugins) on the web, choose **Add ZIP file**, select the download and tap **Install** if prompted. Use the same account and workspace on your iPhone.

<a href="https://chatgpt.com/plugins"><img src="docs/plugin-setup.svg" alt="Plugin setup diagram. Open Plugins, choose Add ZIP file, then select beli-photo-match.zip." width="620"></a>

[No Add ZIP file option?](docs/help.md#alternative-setup)

## Match your photos

In **Shortcuts**, tap **BeliMatch**. Pick meal photos, tap **✓** and check the GPS count. Tap **Share ZIP for ChatGPT**, then **Allow Once** if asked. Choose **Save to Files → On My iPhone → Save**.

<img src="docs/export.png" alt="Tap BeliMatch, choose Share ZIP for ChatGPT and tap Save to Files." width="620">

In [ChatGPT](https://chatgpt.com/), attach the new **Beli-…zip** with **+**. Type `@`, select **Beli Photo Match** from the menu, then finish the message.

> `@Beli Photo Match Find these restaurants.`

The photo ZIP includes precise locations when available. Deleting it in Files leaves your originals in Photos.

[Help](docs/help.md) · [Build from source](shortcut/README.md)
