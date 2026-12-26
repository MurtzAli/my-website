/*
 * Aangan Realty — tiny dependency-free static server for local development.
 *
 * Usage:
 *   npm run dev                 -> http://localhost:4173
 *   PORT=8080 npm run dev       -> custom port
 *   node scripts/serve.mjs 8080 -> custom port as an argument
 *
 * Serves the public/ folder as static files. No caching, so a refresh always
 * shows your latest edits. Not intended for production use.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "public");
const argPort = process.argv.slice(2).find((arg) => /^\d+$/.test(arg));
const PORT = Number(process.env.PORT || argPort || 4173);
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...headers
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch (error) {
    return send(res, 400, "Bad request", { "Content-Type": "text/plain; charset=utf-8" });
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method not allowed", { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" });
  }

  // Resolve inside the project root only (no path traversal).
  const target = path.resolve(ROOT, "." + pathname);
  if (target !== ROOT && !target.startsWith(ROOT + path.sep)) {
    return send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
  }

  fs.stat(target, (statError, stats) => {
    let filePath = target;
    if (!statError && stats.isDirectory()) {
      filePath = path.join(target, "index.html");
    }

    fs.readFile(filePath, (readError, data) => {
      if (readError) {
        const notFound = path.join(ROOT, "index.html");
        const message = "<!doctype html><meta charset=\"utf-8\"><title>Page not found</title><body style=\"font-family:system-ui;padding:3rem;line-height:1.6\"><h1>404 — Page not found</h1><p>That page does not exist on this site.</p><p><a href=\"/\">Back to Aangan Realty</a></p></body>";
        return send(res, 404, req.method === "HEAD" ? "" : message, { "Content-Type": "text/html; charset=utf-8" });
      }
      const type = MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
      send(res, 200, req.method === "HEAD" ? "" : data, { "Content-Type": type, "Content-Length": data.length });
    });
  });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`\n  Port ${PORT} is already in use.`);
    console.error(`  Try another port:  npm run dev -- ${PORT + 1}\n`);
  } else {
    console.error(error);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log("\n  Aangan Realty is running at:\n");
  console.log(`    http://localhost:${PORT}/\n`);
  console.log("  Pages:  /  /properties.html  /about.html  /contact.html  /credits.html");
  console.log("  Press Ctrl+C to stop.\n");
});
