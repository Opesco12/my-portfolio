// Renders the social preview images (1200x630) into public/og/.
//
//   node scripts/generate-og-images.mjs
//
// Needs Google Chrome installed. Set CHROME_PATH to use another Chromium.
// Run it again after adding a project or changing a project's title,
// subtitle or first image, then commit the new PNGs.

import { execFile } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { myProjects } from "../src/projects.ts";
import { SITE_URL } from "../src/seo.ts";

const siteHost = new URL(SITE_URL).host;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "og");
const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const fileUrl = (relative) => pathToFileURL(path.join(root, relative)).href;

const fonts = {
  display: fileUrl("src/assets/fonts/Gambetta-Medium.woff2"),
  sans: fileUrl(
    "node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2",
  ),
  mono: fileUrl(
    "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  ),
};
const portrait = fileUrl("src/assets/emmanuel-portrait.webp");

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const page = (body) => `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: "Gambetta"; src: url("${fonts.display}") format("woff2"); font-weight: 500; }
  @font-face { font-family: "Plex"; src: url("${fonts.sans}") format("woff2"); font-weight: 400; }
  @font-face { font-family: "Plex Mono"; src: url("${fonts.mono}") format("woff2"); font-weight: 400; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { background: #0b1530; color: #ffffff; font-family: "Plex", sans-serif; position: relative; }
  .text { position: absolute; left: 80px; top: 72px; bottom: 72px; display: flex; flex-direction: column; justify-content: space-between; }
  .site { font-family: "Plex Mono", monospace; font-size: 22px; color: #a9b1c3; }
  .name { font-family: "Gambetta", serif; font-weight: 500; letter-spacing: -0.02em; }
  .lede { font-size: 30px; line-height: 1.35; color: #a9b1c3; }
  .tags { font-size: 22px; color: #a9b1c3; }
</style>
</head>
<body>${body}</body>
</html>`;

const homeCard = () =>
  page(`
  <div class="text" style="width: 520px;">
    <div class="site">${siteHost}</div>
    <div>
      <div class="name" style="font-size: 84px; line-height: 1.02;">Emmanuel<br />Oyeleke</div>
      <p class="lede" style="margin-top: 28px;">Software developer building web and mobile apps.</p>
    </div>
    <div class="tags">React, React Native, TypeScript</div>
  </div>
  <img src="${portrait}" alt="" style="position: absolute; right: 80px; top: 95px; width: 440px; height: 440px; object-fit: cover; border-radius: 16px;" />
`);

const projectCard = (project, image) =>
  page(`
  <div class="text" style="width: ${image ? 560 : 900}px;">
    <div class="name" style="font-size: 28px;">Emmanuel Oyeleke</div>
    <div>
      <div class="name" style="font-size: ${project.title.length > 28 ? 52 : 60}px; line-height: 1.05;">${escapeHtml(project.title)}</div>
      <p class="lede" style="margin-top: 20px; font-size: 26px;">${escapeHtml(project.subtitle)}</p>
    </div>
    <div class="site">${siteHost}</div>
  </div>
  ${
    image
      ? `  <div style="position: absolute; left: 700px; top: 72px; width: 600px; height: 600px; border-radius: 16px 0 0 0; overflow: hidden; background: #14234a; border: 1px solid #26365f;">
    <img src="${escapeHtml(image)}" alt="" style="width: 100%; height: 100%; object-fit: cover; object-position: top left;" />
  </div>`
      : ""
  }
`);

// Headless Chrome on macOS can linger after writing the screenshot, so
// stop it as soon as the PNG is on disk.
const screenshot = (htmlFile, pngFile, profileDir) =>
  new Promise((resolve, reject) => {
    rmSync(pngFile, { force: true });
    let done = false;
    const finish = (error) => {
      if (done) return;
      done = true;
      clearInterval(poll);
      child.kill();
      if (error) reject(error);
      else resolve();
    };
    const poll = setInterval(() => {
      // Give Chrome a moment to finish writing before stopping it.
      if (existsSync(pngFile) && statSync(pngFile).size > 0) {
        setTimeout(() => finish(), 500);
      }
    }, 250);
    const child = execFile(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--hide-scrollbars",
        `--user-data-dir=${profileDir}`,
        "--window-size=1200,630",
        "--virtual-time-budget=8000",
        `--screenshot=${pngFile}`,
        pathToFileURL(htmlFile).href,
      ],
      { timeout: 60_000 },
      (error) => {
        if (existsSync(pngFile)) finish();
        else finish(error ?? new Error(`No screenshot for ${pngFile}`));
      },
    );
  });

// Projects whose screenshot can't be fetched get a text-only card.
const reachable = async (url) => {
  try {
    const response = await fetch(url, { method: "HEAD" });
    return response.ok;
  } catch {
    return false;
  }
};

// Images under public/ (paths starting with "/") are read from disk.
const resolveImage = async (src) => {
  if (!src) return null;
  if (src.startsWith("/")) {
    const file = path.join(root, "public", src);
    return existsSync(file) ? pathToFileURL(file).href : null;
  }
  return (await reachable(src)) ? src : null;
};

// A project with a cover mockup gets it full-bleed, with the text over its
// left side, like its card on the site.
const coverCard = (project, cover) =>
  page(`
  <img src="${escapeHtml(cover)}" alt="" style="position: absolute; inset: 0; width: 1200px; height: 630px; object-fit: cover; object-position: right center;" />
  <div class="text" style="width: 500px;">
    <div class="name" style="font-size: 28px;">Emmanuel Oyeleke</div>
    <div>
      <div class="name" style="font-size: 60px; line-height: 1.05;">${escapeHtml(project.title)}</div>
      <p class="lede" style="margin-top: 20px; font-size: 26px; color: rgba(255,255,255,.9);">${escapeHtml(project.subtitle)}</p>
    </div>
    <div class="site" style="color: rgba(255,255,255,.9);">${siteHost}</div>
  </div>
`);

const jobs = [{ name: "home", html: homeCard() }];
for (const project of myProjects) {
  const cover = await resolveImage(project.cardCover);
  if (cover) {
    jobs.push({ name: project.slug, html: coverCard(project, cover) });
    continue;
  }
  const image = await resolveImage(project.cardImage ?? project.images[0]);
  if (!image) console.warn(`No screenshot for ${project.slug}, text only`);
  jobs.push({ name: project.slug, html: projectCard(project, image) });
}

mkdirSync(outDir, { recursive: true });
const workDir = mkdtempSync(path.join(tmpdir(), "og-"));

try {
  for (const job of jobs) {
    const htmlFile = path.join(workDir, `${job.name}.html`);
    const pngFile = path.join(outDir, `${job.name}.png`);
    writeFileSync(htmlFile, job.html);
    // A fresh profile per image: a stopped Chrome leaves its profile locked.
    await screenshot(
      htmlFile,
      pngFile,
      path.join(workDir, `profile-${job.name}`),
    );
    console.log(`public/og/${job.name}.png`);
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
