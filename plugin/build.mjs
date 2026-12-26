import { execFileSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "shortcut", "dist");
const manifest = JSON.parse(await readFile(join(root, "plugin/plugin.json"), "utf8"));
const skill = "match-restaurant-photos";
const staging = await mkdtemp(join(tmpdir(), "beli-plugin-"));
try {
  const folder = join(staging, manifest.name);
  const archive = manifest.name + ".zip";
  await mkdir(join(folder, "skills", skill), { recursive: true });
  await mkdir(join(folder, "assets"));
  await copyFile(join(root, "plugin/plugin.json"), join(folder, "plugin.json"));
  await copyFile(join(root, "plugin/assets/icon.svg"), join(folder, "assets/icon.svg"));
  await copyFile(join(root, skill, "SKILL.md"), join(folder, "skills", skill, "SKILL.md"));

  // Generate the older client manifest from the same metadata so both names stay identical.
  const { $schema, extensions, ...metadata } = manifest;
  const legacy = { ...metadata, skills: "./skills", interface: extensions["com.openai"].interface };
  await mkdir(join(folder, ".codex-plugin"));
  await writeFile(join(folder, ".codex-plugin/plugin.json"), JSON.stringify(legacy, null, 2) + "\n");

  execFileSync("zip", ["-Xq", join(staging, archive), "plugin.json", ".codex-plugin/plugin.json",
    "assets/icon.svg", "skills/" + skill + "/SKILL.md"], { cwd: folder });
  await mkdir(dist, { recursive: true });
  await copyFile(join(staging, archive), join(dist, archive));
  console.log(join(dist, archive));
} finally {
  await rm(staging, { recursive: true, force: true });
}
