# Help with Beli Photo Match

[Back to the iPhone guide](../README.md)

## Where did the download go?

Look in [Safari’s Downloads list](https://support.apple.com/en-us/102440) or search **Files** for **BeliMatch.shortcut**. If Shortcuts shows the workflow editor after installation, tap the back arrow. Tap the orange tile to run it.

## Why are some photos missing GPS?

Open a photo in Photos and swipe up to check for a map. If the photo has a location, run **BeliMatch** from Shortcuts and select it there. If you start in Photos, use **Share → Options** and check that [Location is enabled](https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios) before choosing **BeliMatch**.

For photos without GPS, include a receipt, menu or storefront from the same meal. For the exact place name shown by Apple, include a screenshot of the photo’s Info panel with an identifiable filename. Times can display in your phone’s current time zone.

## What if ChatGPT can’t open the ZIP?

Opening archives requires [file analysis](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt). Run BeliMatch again and choose **Share labeled photos**. Review the copies, close the preview and share them or save them to Files. Attach the copies in ChatGPT and send this message.

> Use the time, latitude and longitude printed below each photo to identify the restaurant for Beli. Verify the exact Google Maps branch, link and address. Flag uncertain matches.

[Ordinary image inputs omit metadata](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq), so the labels keep these details visible.

## Do I need to install the ChatGPT skill?

The trip ZIP already includes [SKILL.md](../match-restaurant-photos/SKILL.md). To reuse it separately, download the [skill ZIP](https://github.com/AndrewYinLi/beli-photo-match/releases/latest/download/match-restaurant-photos.zip) and follow [ChatGPT’s skill setup](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) if your account supports uploads. This ZIP only contains instructions.

## Where do my photos go?

BeliMatch prepares copies on your iPhone and opens the share sheet. It has no automatic upload or deletion step. The trip ZIP contains numbered JPEGs, a text file with the available source names, times and GPS coordinates, and the matching instructions. GitHub only hosts the downloads. When you attach your export to ChatGPT, the data goes to ChatGPT. Deleting a local export leaves the chat attachment and Photos originals in place.
