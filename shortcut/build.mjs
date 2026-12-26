import { execFileSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Shortcut } from "shortcutkit";
import { makeShortcut } from "./match.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "shortcut", "dist");
const archive = "match-restaurant-photos.zip";
const staging = await mkdtemp(join(tmpdir(), "beli-build-"));
try {
  const shortcut = makeShortcut();
  const filename = shortcut.name + ".shortcut";
  const unsigned = await shortcut.write(join(staging, "unsigned.shortcut"));
  // Only public signatures are suitable for distribution. Never reuse a private export.
  Shortcut.sign(unsigned, join(staging, filename), "anyone");
  execFileSync("zip", ["-Xq", join(staging, archive), "match-restaurant-photos/SKILL.md"], { cwd: root });
  await mkdir(dist, { recursive: true });
  for (const file of [filename, archive]) {
    const destination = join(dist, file);
    await copyFile(join(staging, file), destination);
    console.log(destination);
  }
} finally {
  await rm(staging, { recursive: true, force: true });
}
