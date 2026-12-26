# Beli Photo Match

Turn iPhone meal photos into a list of restaurants for Beli, with verified branch names, addresses and Google Maps links.

## 1. Install on iPhone

**[Download BeliMatch.shortcut](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/BeliMatch.shortcut)** in Safari. Open it in **Files → Downloads** and tap **Add Shortcut**. If the editor opens, tap **‹** to go back.

<a href="https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/BeliMatch.shortcut"><img src="docs/install.png" alt="Open the orange BeliMatch.shortcut file and tap the blue Add Shortcut button." width="620"></a>

## 2. Pick your photos

In **Shortcuts**, tap **BeliMatch**. Select meal photos and tap **✓**. Check the GPS count, then tap **Share ZIP for ChatGPT**. Choose **Allow Once** if asked, then **Save to Files → On My iPhone → Save**.

<img src="docs/export.png" alt="Tap the orange BeliMatch tile, choose Share ZIP for ChatGPT and tap Save to Files." width="620">

## 3. Get your matches

In [ChatGPT](https://chatgpt.com/), tap **+** and attach the **Beli-…zip** you saved. Copy and send this prompt.

```text
Follow SKILL.md in the ZIP.
Match these meals for Beli
using the GPS in manifest.txt.
Flag uncertain branches.
```

The ZIP includes precise locations when available. You can delete it in Files without affecting your originals in Photos.

[Missing GPS or ZIP trouble?](docs/help.md) · [Optional ChatGPT skill](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/match-restaurant-photos.zip) · [Build from source](shortcut/README.md)
