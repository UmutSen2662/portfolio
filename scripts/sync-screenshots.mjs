import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_DIR = join(ROOT, "public", "images");
const config = JSON.parse(await readFile(join(ROOT, "scripts", "screenshot-sources.json"), "utf8"));
const { width = 1920, height = 1080, quality = 88 } = config.output || {};

const hash = (buffer) => createHash("sha256").update(buffer).digest("hex").slice(0, 12);

function expandPath(path) {
  return path.startsWith("~/") ? join(homedir(), path.slice(2)) : resolve(ROOT, path);
}

function localHead(path) {
  try {
    return execFileSync("git", ["-C", path, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return null;
  }
}

async function readSource(project, projectId, image) {
  const localPath = project.localPath ? expandPath(project.localPath) : null;

  if (localPath && existsSync(localPath)) {
    const head = localHead(localPath);
    if (!project.ref || head === project.ref) {
      try {
        console.log(`${projectId}: using ${localPath} at ${head || "working tree"}`);
        return await readFile(join(localPath, image.source));
      } catch {
        console.log(`${projectId}: ${image.source} is missing locally; fetching pinned commit`);
      }
    } else {
      console.log(
        `${projectId}: local HEAD ${head} does not match ${project.ref}; fetching pinned commit`,
      );
    }
  }

  const url = `https://raw.githubusercontent.com/${project.repo}/${project.ref}/${image.source
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${projectId}: could not fetch ${url} (${response.status})`);
  }
  console.log(`${projectId}: fetched ${image.source} at ${project.ref.slice(0, 7)}`);
  return Buffer.from(await response.arrayBuffer());
}

async function backgroundFor(image) {
  const { data } = await image
    .clone()
    .extract({ left: 0, top: 0, width: 1, height: 1 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { r: data[0], g: data[1], b: data[2], alpha: 1 };
}

async function renderImage(source, imageConfig, project) {
  const image = sharp(source, { animated: false });
  const fit = imageConfig.fit || project.fit || "cover";

  if (fit === "contain") {
    const requested = imageConfig.background || project.background || "auto";
    const background = requested === "auto" ? await backgroundFor(image) : requested;
    return image
      .resize({ width, height, fit: "contain", background })
      .flatten({ background })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  return image
    .resize({ width, height, fit: "cover", position: "centre" })
    .webp({ quality, effort: 6 })
    .toBuffer();
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  const existing = new Set(await readdir(OUTPUT_DIR));
  let written = 0;

  for (const [projectId, project] of Object.entries(config.projects || {})) {
    if (!project.repo || !project.ref) {
      throw new Error(`${projectId}: repo and ref are required`);
    }

    const outputs = new Set();

    for (const [index, image] of (project.images || []).entries()) {
      const sourceName = `${projectId}-${index + 1}.webp`;
      outputs.add(sourceName);

      const source = await readSource(project, projectId, image);
      const rendered = await renderImage(source, image, project);
      const metadata = await sharp(rendered).metadata();

      if (metadata.width !== width || metadata.height !== height) {
        throw new Error(
          `${projectId}/${image.source}: got ${metadata.width}x${metadata.height}, expected ${width}x${height}`,
        );
      }

      const outputPath = join(OUTPUT_DIR, sourceName);
      const previous = existsSync(outputPath) ? await readFile(outputPath) : null;
      await writeFile(outputPath, rendered);
      written++;

      const state = previous && hash(previous) === hash(rendered) ? "unchanged" : "updated";
      console.log(
        `${state} ${sourceName} ${metadata.width}x${metadata.height} (${Math.round(rendered.length / 1024)} KiB)`,
      );
    }

    for (const file of existing) {
      if (file.startsWith(`${projectId}-`) && file.endsWith(".webp") && !outputs.has(file)) {
        await unlink(join(OUTPUT_DIR, file));
        existing.delete(file);
        console.log(`removed stale ${file}`);
      }
    }
  }

  console.log(`Synced ${written} screenshot(s) into ${OUTPUT_DIR}`);
}

await main();
