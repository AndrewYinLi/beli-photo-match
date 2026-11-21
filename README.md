# Beli Photo Match

Turn a trip’s iPhone meal photos into a table of restaurants you can look up in Beli. The skill uses the original photos’ GPS coordinates and capture times, reads clues such as signs and receipts, and checks the name and address of the specific Google Maps branch. You can submit a whole trip from your phone and come back to the results in ChatGPT Work.

## Set it up on your iPhone

1. Open this repository in Safari, open the [restaurant-matching skill](match-restaurant-photos/SKILL.md), and copy the page URL.
2. Open ChatGPT with the account you’ll use on your phone. In **Plugins**, find **Plugin Creator** and install it. Availability depends on your account and workspace. [ChatGPT plugin setup](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)
3. Start a **Work** chat, select **@plugin-creator**, and send the following message with the URL you copied.

   > Create a personal plugin named Beli Photo Match. Use the SKILL.md at this link as its instructions. Preserve the branch verification rules and the four-column results table. Prepare it for me to install. [paste link here]

4. Review the plugin, tap **Install** when offered, and open a fresh Work chat to use it. If Plugin Creator is available only on the web for your account, complete setup at [chatgpt.com](https://chatgpt.com/) using the same account and workspace as your iPhone. [Plugin Creator guide](https://learn.chatgpt.com/docs/build-plugins)

If your workspace offers **Plugins → Skills → Create → Upload**, you can also upload the [packaged skill](match-restaurant-photos.zip) there. If neither creation option is available, attach the skill instructions to a Work chat with your trip and ask it to follow them for that batch. [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

## Match a trip

1. In **Photos**, select the meal photos. Include any receipt, menu, or storefront shots from the same visit. If you want the exact place label shown in Photos, include a screenshot of the photo’s **Info** panel with the filename visible.
2. Tap **Share → Export Unmodified Originals** and save the selection to a new trip folder in **Files**. Long-press the folder and tap **Compress**. The ZIP preserves the original files for metadata extraction. Ordinary chat image inputs omit filenames and metadata. [Apple’s export instructions](https://support.apple.com/en-us/111762) · [ChatGPT image inputs](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq)
3. Attach the **trip ZIP** in ChatGPT Work and send **“Use Beli Photo Match to match these photos for Beli. Finish the batch and flag any uncertain branches.”** Once the upload finishes and the task starts, you can leave the app and return to that chat. The chat needs file analysis to open the ZIP and web access to check Maps listings. [File analysis](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt) · [Cloud browser in Work](https://learn.chatgpt.com/docs/browser)

## Read the table

| Photo | Apple Maps name | Google Maps name | Restaurant address |
| --- | --- | --- | --- |
| Original filename and visual cue, with a thumbnail when available | Supplied place label, or a name marked “Apple Maps lookup” | Exact display name linked to the verified branch | Street address from that listing |

Use the Google Maps name and address to find the branch in Beli. In Korea, the skill searches both Hangul and romanized names. When two branches fit the evidence, the row says **Needs review** and lists the clue that could settle it. If a photo has no GPS, a receipt from the same meal can still identify the branch.
