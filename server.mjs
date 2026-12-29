// Minimal static server for the Coolify deploy test: serves dist/ with clean
// URLs and an SPA fallback, plus a /health endpoint for the health check.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";

const root = join(import.meta.dirname, "dist");
const port = Number(process.env.PORT) || 3000;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

// Resolve a URL path to a file inside dist/, or null. Tries the exact file,
// then "<path>.html" and "<path>/index.html" (clean URLs).
async function resolve(urlPath) {
  const base = normalize(join(root, decodeURIComponent(urlPath)));
  if (base !== root && !base.startsWith(root + sep)) return null;
  for (const candidate of [base, `${base}.html`, join(base, "index.html")]) {
    if (await isFile(candidate)) return candidate;
  }
  return null;
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");

  if (pathname === "/health") {
    res.writeHead(200, {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-served-by": "node-server",
    });
    res.end('{"status":"ok"}');
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { allow: "GET, HEAD" });
    res.end();
    return;
  }

  let file;
  try {
    file = (await resolve(pathname)) ?? join(root, "index.html");
  } catch {
    res.writeHead(400);
    res.end();
    return;
  }

  const headers = {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "x-content-type-options": "nosniff",
    "x-served-by": "node-server",
    "cache-control": file.startsWith(join(root, "assets") + sep)
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  };
  res.writeHead(200, headers);
  if (req.method === "HEAD") return res.end();
  createReadStream(file).pipe(res);
});

throw new Error("Deliberate startup crash for the Coolify health-check test");

server.listen(port, () => console.log(`Listening on :${port}`));

for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
