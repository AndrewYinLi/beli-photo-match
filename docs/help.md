# Help with Beli Photo Match

[Back to the iPhone guide](../README.md)

## Alternative setup

[Plugin ZIP imports](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) are available on ChatGPT web for supported accounts. If **Add ZIP file** is missing on iPhone, check [Plugins](https://chatgpt.com/plugins) in a desktop browser with the same account and workspace.

If you have [Plugin Creator](https://learn.chatgpt.com/docs/build-plugins), install it from Plugins. In a new chat, type `@`, select **Plugin Creator**, and send this one-time request.

```text
Create a personal plugin named Beli Photo Match.
Use the exact skill instructions at
https://raw.githubusercontent.com/AndrewYinLi/beli-photo-match/main/match-restaurant-photos/SKILL.md
Set the default prompt to “Find these restaurants.”
Prepare it for me to install.
```

Review the plugin, install it when prompted, then start a fresh chat. If ChatGPT can’t open the link, attach [SKILL.md](../match-restaurant-photos/SKILL.md) to the setup request.

If your account has neither option, attach the photo ZIP to a chat with file analysis and send **Follow SKILL.md in the ZIP to find these restaurants.** This works one batch at a time.

## Which ZIP do I use?

| File | Where it goes |
| --- | --- |
| [beli-photo-match.zip](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/beli-photo-match.zip) | Import once in **Plugins → Add ZIP file**. This installs a personal copy of the plugin. |
| **Beli-…zip** | Attach this file from Shortcuts in the chat each time. It contains your photo copies, times, locations and matching instructions. |
| [match-restaurant-photos.zip](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/match-restaurant-photos.zip) | Optional [standalone skill](https://help.openai.com/en/articles/20001066-skills-in-chatgpt). Skip it if you want the named plugin. |

## Why doesn’t the mention work?

Start a new chat. Type `@` and **select Beli Photo Match** under Plugins. Pasting the name as plain text can leave the plugin unselected. If it’s missing, check **Plugins → Installed** on the account and workspace used for setup. If available, use **Upload new version** on the plugin’s details to update an older copy. Imported plugins don’t update automatically from GitHub.

## Where did the download go?

Look in [Safari’s Downloads list](https://support.apple.com/en-us/102440) or search **Files** for **BeliMatch.shortcut**. If Shortcuts shows the workflow editor after installation, tap the back arrow. Tap the orange tile to run it.

## Why are some photos missing GPS?

Open a photo in Photos and swipe up to check for a map. If the photo has a location, run **BeliMatch** from Shortcuts and select it there. If you start in Photos, use **Share → Options** and check that [Location is enabled](https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios) before choosing **BeliMatch**.

For photos without GPS, include a receipt, menu or storefront from the same meal. For the exact place name shown by Apple, include a screenshot of the photo’s Info panel with an identifiable filename. Times can display in your phone’s current time zone.

## What if ChatGPT can’t open the ZIP?

Opening archives requires [file analysis](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt). Run BeliMatch again and choose **Share labeled photos**. Review the copies, close the preview and share them or save them to Files. Attach the copies in ChatGPT, select **Beli Photo Match** from the `@` menu and send **Find these restaurants.**

[Ordinary image inputs omit metadata](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq), so the labels keep these details visible.

## Where do my photos go?

BeliMatch prepares copies on your iPhone and opens the share sheet. It has no automatic upload or deletion step. GitHub only hosts the downloads. When you attach an export to ChatGPT, the data goes to ChatGPT. Deleting a local export leaves the chat attachment and Photos originals in place.
