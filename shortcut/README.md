# Build BeliMatch

For iPhone setup, see the [quick start](../README.md). To build a release, use a Mac signed in to your Apple Account with Node.js 20 or newer. From the repository root run

```sh
cd shortcut
npm ci --ignore-scripts
npm run build
```

The [builder](build.mjs) uses [Apple’s Anyone signing mode](https://support.apple.com/guide/shortcuts-mac/apd455c82f02/mac) for public distribution. Apple validates the Shortcut definition. No library photos are used to build it.

To rebuild just the ChatGPT plugin, run `npm run build:plugin` from this directory. The [plugin builder](../plugin/build.mjs) packages the [manifest](../plugin/plugin.json), icon and the same [matching instructions](../match-restaurant-photos/SKILL.md) used by the Shortcut. This step requires Node.js and `zip`. It does not sign a Shortcut or upload anything.

## Release checklist

1. Open `dist/BeliMatch.shortcut` on iPhone. Test a geotagged photo and one without GPS. Check the count, coordinate signs, missing value and pairing in both output modes.
2. Extract a test trip ZIP. Check that each `photo-N.jpg` matches its row in `manifest.txt` and that `SKILL.md` matches the [source](../match-restaurant-photos/SKILL.md).
3. If the skill changed, refresh the existing repository copy with `cp dist/match-restaurant-photos.zip ../match-restaurant-photos.zip`. Review and commit the source, documentation and skill changes.
4. Check the plugin version in `plugin/plugin.json` against the intended release. Inspect `dist/beli-photo-match.zip` for the manifest and `skills/match-restaurant-photos/SKILL.md`. In a test account with ZIP imports, import it on ChatGPT web and select **Beli Photo Match** from the `@` menu. Attach a test trip ZIP and send **Find these restaurants.**
5. Attach `dist/BeliMatch.shortcut`, `dist/beli-photo-match.zip` and `dist/match-restaurant-photos.zip` to the [GitHub release](https://github.com/AndrewYinLi/beli-photo-match/releases) for that commit. Keep these filenames stable for the [latest release links](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases). Verify all three downloads after publishing.

Privately signed shortcuts contain the signer's contact information. Never use a personal export for a release.
