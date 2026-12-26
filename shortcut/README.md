# Build BeliMatch

For iPhone setup, see the [quick start](../README.md). To build a release, use a Mac signed in to your Apple Account with Node.js 20 or newer. From the repository root run

```sh
cd shortcut
npm ci --ignore-scripts
npm run build
```

The [builder](build.mjs) uses [Apple’s Anyone signing mode](https://support.apple.com/guide/shortcuts-mac/apd455c82f02/mac) for public distribution. Apple validates the Shortcut definition. No library photos are used to build it.

## Release checklist

1. Open `dist/BeliMatch.shortcut` on iPhone. Test a geotagged photo and one without GPS. Check the count, coordinate signs, missing value and pairing in both output modes.
2. Extract a test trip ZIP. Check that each `photo-N.jpg` matches its row in `manifest.txt` and that `SKILL.md` matches the [source](../match-restaurant-photos/SKILL.md).
3. If the skill changed, refresh the existing repository copy with `cp dist/match-restaurant-photos.zip ../match-restaurant-photos.zip`. Review and commit the source, documentation and skill changes.
4. Create a [GitHub release](https://github.com/AndrewYinLi/beli-photo-match/releases) for that commit. Attach only `dist/BeliMatch.shortcut` and `dist/match-restaurant-photos.zip`. Keep these filenames stable for the [latest release links](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases) in the README. Verify both downloads after publishing.

Privately signed shortcuts contain the signer's contact information. Never use a personal export for a release.
