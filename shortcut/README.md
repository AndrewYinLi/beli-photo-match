# Build BeliMatch

For iPhone setup, see the [quick start](../README.md). To build a release, use a Mac signed in to your Apple Account with Node.js 20 or newer. From the repository root run

```sh
cd shortcut
npm ci --ignore-scripts
npm test
npm run build
```

The [builder](build.mjs) uses [Apple’s Anyone signing mode](https://support.apple.com/guide/shortcuts-mac/apd455c82f02/mac) for public distribution. Apple validates the Shortcut definition. No library photos are used to build it.

To rebuild just the ChatGPT plugin, run `npm run build:plugin` from this directory. The [plugin builder](../plugin/build.mjs) packages the [manifest](../plugin/plugin.json), icon and [matching instructions](../match-restaurant-photos/SKILL.md). This step requires Node.js and `zip`. It does not sign a Shortcut or upload anything.

## Queue behavior

The import question binds the first action to the user's chosen parent folder. The Shortcut creates or reuses its BeliMatch child. Each addition renders the source label, capture time and coordinates below a resized image. The SHA-256 of the resulting JPEG forms the filename, so the same bytes produce the same file. Clear queue checks both the filename and the file contents before passing those Files items to Delete Files. It never passes items from Photos.

## Release checklist

1. Open `dist/BeliMatch.shortcut` on iPhone and select **On My iPhone** during setup. Add test photos over separate runs using both the share sheet and **Add photos**. Inspect the footer for the source name, time, coordinate signs and **GPS unavailable** on a photo without a location.
2. In an isolated test folder, add an unrelated JPEG, a file with a mismatched BeliMatch name and a subfolder. Cancel cleanup once and check the queue is unchanged. Run **Clear queue** again and verify only generated copies were removed. Verify the originals in Photos. Repeat on an empty queue.
3. If the skill changed, refresh the existing repository copy with `cp dist/match-restaurant-photos.zip ../match-restaurant-photos.zip`. Review and commit the source, documentation and skill changes.
4. Check the plugin version in `plugin/plugin.json` against the intended release. Inspect `dist/beli-photo-match.zip` for the manifest and `skills/match-restaurant-photos/SKILL.md`. In a test account with ZIP imports, import it on ChatGPT web and select **Beli Photo Match** from the `@` menu. Attach several labeled test copies and send **Find these restaurants.**
5. Attach `dist/BeliMatch.shortcut`, `dist/beli-photo-match.zip` and `dist/match-restaurant-photos.zip` to the [GitHub release](https://github.com/AndrewYinLi/beli-photo-match/releases) for that commit. Keep these filenames stable for the [latest release links](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases). Verify all three downloads after publishing.

Privately signed shortcuts contain the signer's contact information. Never use a personal export for a release.
