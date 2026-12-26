# Help with Beli Photo Match

[Back to the iPhone guide](../README.md)

## Why am I still being asked to zip photos?

In Shortcuts, touch and hold the old ZIP-making BeliMatch tile, then tap **Delete**. [Download the new Shortcut](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/BeliMatch.shortcut). If you have two copies, tap **…** on each. Keep the one whose first action creates the **BeliMatch** folder. The plugin ZIP is only for installation.

## How do I choose the local folder?

Open the download in **Files**. Tap **Set Up Shortcut**. Next to **Folder**, tap the blue **Shortcuts** name. Choose **Browse → On My iPhone → Open**, then **Add Shortcut**. If the editor opens, tap the back arrow. If you skipped setup, edit the first **Create folder** action to use **On My iPhone** as its parent.

In Photos, choose a photo, tap **Share** and scroll down to **BeliMatch**. Use **Edit Actions** to add it to Favorites. On first use, iOS may ask for permission to save files. [Always Allow](https://support.apple.com/guide/shortcuts/apd961a4fc65/ios) remembers that choice. You can also use **Shortcuts → BeliMatch → Add photos**.

## Where are the photos?

BeliMatch creates **On My iPhone → BeliMatch** the first time it runs. Each JPEG has a visible label because [ChatGPT image inputs omit metadata](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). This can include a source name, precise GPS and capture time. Check the copies before uploading. Keep this folder just for the queue.

In ChatGPT, open **+** and choose the file picker (sometimes labeled **Add photos & files**). Browse to that folder and select all the copies for the batch. If the app limits how many files you can attach, send smaller groups in the same chat. Wait to clear until you have checked the entire folder.

The Shortcut sends nothing to GitHub or ChatGPT. Only attachments you send in the chat go to ChatGPT. The plugin can use location clues to search for places. It cannot open the folder, monitor new photos or remove them.

## What does Clear queue remove?

**Shortcuts → BeliMatch → Clear queue** removes every intact BeliMatch copy in that folder, including any you added after uploading. It checks each filename against the contents and skips subfolders. A renamed or edited copy may need to be removed manually in Files. Your Photos originals and ChatGPT attachments stay in place. Removed files may remain in **Recently Deleted** in Files.

## Why is GPS unavailable?

Swipe up in Photos and check for a map. If there is one, check **Share → Options → [Location](https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios)** or use **Shortcuts → BeliMatch → Add photos**. For a photo without GPS, include a receipt, menu or storefront from the same visit. The displayed time may use your phone’s current time zone.

## Why doesn’t the mention work?

Start a new chat. Type `@` and select **Beli Photo Match** under Plugins. Pasting the name as plain text can leave the plugin unselected. Check **Plugins → Installed** on the same account and workspace. To update an imported plugin, use **Upload new version** if available and select the [latest plugin ZIP](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/beli-photo-match.zip).

## Alternative setup

[Plugin ZIP imports](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) are available on ChatGPT web for supported accounts. If **Add ZIP file** is missing on iPhone, try [Plugins](https://chatgpt.com/plugins) in a desktop browser with the same account and workspace.

If you have [Plugin Creator](https://learn.chatgpt.com/docs/build-plugins), select it from the `@` menu and send this one-time request.

```text
Create a personal plugin named Beli Photo Match.
Use the exact skill instructions at
https://raw.githubusercontent.com/AndrewYinLi/beli-photo-match/main/match-restaurant-photos/SKILL.md
Set the default prompt to “Find these restaurants.”
Prepare it for me to install.
```

Review the plugin, install it when prompted, then start a fresh chat. If ChatGPT can’t open the link, attach [SKILL.md](../match-restaurant-photos/SKILL.md) to the setup request.

The [standalone skill ZIP](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/match-restaurant-photos.zip) is optional. To try one batch without installing anything, attach the labeled copies and ask ChatGPT to find each restaurant from the printed GPS, time and visual clues.
