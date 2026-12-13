#!/usr/bin/env node
/**
 * Janakpuri Homes — Original Property Asset Import & Optimization Workflow
 *
 * Converts authorized business photographs / Instagram exports from:
 *   assets/instagram-inbox/<category>/*.{jpg,jpeg,png,webp}
 * into optimized, responsive-ready WebP files under:
 *   public/images/<category>/<slug>.webp
 * and updates lib/asset-manifest.json.
 *
 * Usage:
 *   node scripts/import-property-assets.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const INBOX_DIR = path.join(ROOT, 'assets', 'instagram-inbox');
const PUBLIC_IMAGES_DIR = path.join(ROOT, 'public', 'images');
const MANIFEST_PATH = path.join(ROOT, 'lib', 'asset-manifest.json');

const CATEGORIES = ['builder-floors', 'dda-flats', 'residences', 'commercial'];
const VALID_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function toKebabSlug(filename) {
  const base = path.basename(filename, path.extname(filename));
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function findFfmpeg() {
  for (const candidate of ['/usr/bin/ffmpeg', 'ffmpeg']) {
    try {
      execFileSync(candidate, ['-version'], { stdio: 'ignore' });
      return candidate;
    } catch {
      // Try next binary
    }
  }
  return null;
}

function main() {
  for (const cat of CATEGORIES) {
    fs.mkdirSync(path.join(INBOX_DIR, cat), { recursive: true });
    fs.mkdirSync(path.join(PUBLIC_IMAGES_DIR, cat), { recursive: true });
  }

  const ffmpegBin = findFfmpeg();
  let importedCount = 0;

  for (const cat of CATEGORIES) {
    const srcFolder = path.join(INBOX_DIR, cat);
    const dstFolder = path.join(PUBLIC_IMAGES_DIR, cat);
    const entries = fs.readdirSync(srcFolder, { withFileTypes: true });

    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!VALID_EXT.has(ext)) continue;

      const slug = toKebabSlug(entry.name);
      if (!slug) continue;

      const resolvedInboxDir = path.resolve(INBOX_DIR);
      const resolvedPublicDir = path.resolve(PUBLIC_IMAGES_DIR);
      const srcPath = path.resolve(srcFolder, entry.name);
      const dstPath = path.resolve(dstFolder, `${slug}.webp`);

      if (
        !srcPath.startsWith(resolvedInboxDir + path.sep) ||
        !dstPath.startsWith(resolvedPublicDir + path.sep)
      ) {
        console.error(`[import-property-assets] Unsafe path outside target directory skipped: ${entry.name}`);
        continue;
      }

      if (!ffmpegBin) {
        console.error(
          `[import-property-assets] ffmpeg not found. Cannot optimize ${entry.name} -> WebP.`
        );
        process.exitCode = 1;
        return;
      }

      execFileSync(
        ffmpegBin,
        [
          '-y',
          '-i',
          srcPath,
          '-vf',
          "scale='min(1600,iw)':-2",
          '-c:v',
          'libwebp',
          '-quality',
          '82',
          dstPath,
          '-loglevel',
          'error',
        ],
        { stdio: 'inherit' }
      );
      importedCount += 1;
      console.log(`Optimized: ${cat}/${entry.name} -> public/images/${cat}/${slug}.webp`);
    }
  }

  // Re-index existing optimized assets in public/images/
  const approvedAssets = [];
  for (const cat of CATEGORIES) {
    const dir = path.join(PUBLIC_IMAGES_DIR, cat);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.webp')).sort();
    for (const file of files) {
      const stat = fs.statSync(path.join(dir, file));
      approvedAssets.push({
        category: cat,
        filename: file,
        publicPath: `/images/${cat}/${file}`,
        bytes: stat.size,
      });
    }
  }

  const existingManifest = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
    : {};

  const updatedManifest = {
    ...existingManifest,
    lastSyncedAt: new Date().toISOString(),
    importedFromInbox: importedCount,
    approvedAssets,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(updatedManifest, null, 2) + '\n', 'utf8');
  console.log(
    `Indexed ${approvedAssets.length} local WebP assets into lib/asset-manifest.json (${importedCount} newly converted).`
  );
}

main();
