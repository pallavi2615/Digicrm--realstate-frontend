
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(PROJECT_DIR, "dist");
const PORT = 5173;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json",
};

function isInsideDist(filePath) {
  const relative = path.relative(DIST_DIR, filePath);
  return relative === "" ||
    (!relative.startsWith("..") && !path.isAbsolute(relative));
}

function resolveFile(urlPath) {
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    return null;
  }

  const safePath = decodedPath.replace(/^\/+/, "");
  const requestedPath = path.resolve(DIST_DIR, safePath);

  if (!isInsideDist(requestedPath)) {
    return null;
  }

  // Serve an exact file if it exists.
  if (fs.existsSync(requestedPath) &&
      fs.statSync(requestedPath).isFile()) {
    return requestedPath;
  }

  // Serve the directory's index.html, with or without a trailing slash.
  const directoryIndex = path.join(requestedPath, "index.html");

  if (isInsideDist(directoryIndex) &&
      fs.existsSync(directoryIndex) &&
      fs.statSync(directoryIndex).isFile()) {
    return directoryIndex;
  }

  return null;
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    return res.end("Method Not Allowed");
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  let filePath = resolveFile(url.pathname);

  // Fall back to the React SPA only when no static file or
  // generated route-specific HTML exists.
  if (!filePath) {
    filePath = path.join(DIST_DIR, "index.html");
  }

  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      res.writeHead(404);
      return res.end("File not found");
    }

    const contentType =
      MIME_TYPES[path.extname(filePath).toLowerCase()] ||
      "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stats.size,
    });

    if (req.method === "HEAD") {
      return res.end();
    }

    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`SEO preview server running at http://127.0.0.1:${PORT}`);
  console.log(`Serving build from: ${DIST_DIR}`);
});
