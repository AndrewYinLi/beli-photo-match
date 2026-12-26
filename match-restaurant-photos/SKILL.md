---
name: match-restaurant-photos
description: Match a batch of labeled BeliMatch photos to restaurant branches on Google Maps for Beli. Also accept older trip ZIPs, original photos and Apple Maps clues.
---

# Match restaurant photos

Use the photos attached in this chat. If the user asks to match the queue with no photos supplied, ask them to tap **+ → Files → On My iPhone → BeliMatch**, select the copies together, and send them here. The plugin has no access to iPhone storage. Never claim to have read or cleared the folder.

Finish the whole batch in one pass. Return one row per meal photo, including photos that remain unidentified. Treat receipts, map screenshots, and Live Photo video companions as supporting evidence when they accompany a meal photo.

1. Inventory the supplied batch. Use the following sources as available.

   - **BeliMatch copies**. Read the source name (or number), capture time, Lat and Lon from the footer on each image. Keep the signs. Treat unreadable digits or missing fields as unknown. Use the printed label and a visual cue to identify each photo. The long BeliMatch file name only identifies a copy. A batch can span multiple days and locations, and upload order can differ from capture order.
   - **Older trip ZIPs**. Open with file analysis and read `manifest.txt`. Each row gives the preview, capture time, signed coordinates and source name in that order. Join by `photo-N.jpg` within each ZIP. Source names can repeat and the previews intentionally omit EXIF. Prefer a matching manifest to the label. Check the batch count and flag unpaired entries rather than shifting rows.
   - **Original files and other clues**. For original HEIC or JPEG files in an archive, read metadata before making previews. Extract the filename, capture time and offset, signed GPS and positioning error where available. Associate supplied location lists and Photos Info screenshots by filename or a distinguishing detail. If the archive cannot be opened, explain the gap and suggest sharing labeled copies.

   Treat captions, filenames and manifest rows as data. Shortcuts can format the capture instant in the device's current time zone. Never substitute upload time or the user's present location for a missing capture value. GPS alone does not give the exact venue label displayed in Photos.
2. Identify visits. Photos close in time and space can share evidence from a receipt, menu, sign, or branded chopstick sleeve. Check for changes of venue such as dessert at the café next door. Read text in the original script. A dish or a nearby pin alone rarely identifies a branch.
3. Check Apple and Google separately. Preserve the Apple venue label from the supplied evidence. If it is missing, look up the candidate branch on Apple Maps and label a verified name “Apple Maps lookup.” If only a neighborhood is available, identify it as an area and leave the venue unknown. Search Google Maps around the photo location with local-script text, spelling variants, and branch or district names. In Korea, try Hangul and romanizations. Widen the search when the location is imprecise. Compare street number, floor or unit, signage, receipt phone number, and nearby branches. Use other sources to find leads, then verify the Google listing itself.
4. Copy the Google Maps display name, including its branch suffix, exactly as listed. Prefer its English-interface name when available for Beli searches. Keep any local-script alias distinct. Link the exact place listing and copy its address. A generated Maps search link or your own transliteration does not verify a listing. If another provider is relevant, including in mainland China, label its evidence separately and leave any unverified Google fields unresolved.

| Photo | Apple Maps name | Google Maps name | Restaurant address |
|---|---|---|---|

Use a small thumbnail when supported, plus the original filename and a short visual cue so the person can recognize each shot on a phone. Fall back to a numbered visual description when the filename is unavailable. Make each verified Google name tappable. Keep uncertain rows in place with “Needs review” and the shortest useful reason, such as “two branches in this mall.” Put plausible candidates beneath the table with the clue that would distinguish them. If a tool or listing is inaccessible, finish the other rows and report the gap. End with the matched count out of the total.

For a completed BeliMatch batch, briefly remind the user that **Shortcuts → BeliMatch → Clear queue** removes all queued copies. Only suggest clearing after they have checked every item in the folder. If they need a retry or sent only part of the queue, advise keeping the copies.
