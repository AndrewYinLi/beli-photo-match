---
name: match-restaurant-photos
description: Match iPhone meal photos and their location metadata to restaurant branches on Google Maps. Use for trip photos, Apple Maps names, or restaurant lookups for Beli.
---

# Match restaurant photos

Finish the whole batch in one pass. Return one row per meal photo, including photos that remain unidentified. Treat receipts, map screenshots, and Live Photo video companions as supporting evidence when they accompany a meal photo.

1. Inventory the photos. For an archive, open it with file analysis and read the original HEIC or JPEG metadata before converting any image to a preview. Extract the filename, capture time (and offset if present), GPS coordinates with their hemisphere signs, and positioning error if available. Accept a supplied location list or Photos Info screenshot as well. Associate evidence by filename or another identifiable detail. When original bytes are inaccessible, use the available clues and identify missing metadata.
2. Identify visits. Photos close in time and space can share evidence from a receipt, menu, sign, or branded chopstick sleeve. Check for changes of venue such as dessert at the café next door. Read text in the original script. A dish or a nearby pin alone rarely identifies a branch.
3. Check Apple and Google separately. Preserve the Apple venue label from the supplied evidence. If it is missing, look up the candidate branch on Apple Maps and label a verified name “Apple Maps lookup.” If only a neighborhood is available, identify it as an area and leave the venue unknown. Search Google Maps around the photo location with local-script text, spelling variants, and branch or district names. In Korea, try Hangul and romanizations. Widen the search when the location is imprecise. Compare street number, floor or unit, signage, receipt phone number, and nearby branches. Use other sources to find leads, then verify the Google listing itself.
4. Copy the Google Maps display name, including its branch suffix, exactly as listed. Prefer its English-interface name when available for Beli searches. Keep any local-script alias distinct. Link the exact place listing and copy its address. A generated Maps search link or your own transliteration does not verify a listing. If another provider is relevant, including in mainland China, label its evidence separately and leave any unverified Google fields unresolved.

| Photo | Apple Maps name | Google Maps name | Restaurant address |
|---|---|---|---|

Use a small thumbnail when supported, plus the original filename and a short visual cue so the person can recognize each shot on a phone. Fall back to a numbered visual description when the filename is unavailable. Make each verified Google name tappable. Keep uncertain rows in place with “Needs review” and the shortest useful reason, such as “two branches in this mall.” Put plausible candidates beneath the table with the clue that would distinguish them. If a tool or listing is inaccessible, finish the other rows and report the gap. End with the matched count out of the total.
