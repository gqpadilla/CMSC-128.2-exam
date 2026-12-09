#!/usr/bin/env node
// Tiny static server for the video: node build/serve.js [port]
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const PORT = +process.argv[2] || 8765;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".m4a": "audio/mp4", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml" };
http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    if (p.endsWith("/")) p += "index.html";
    const file = path.join(ROOT, path.normalize(p));
    if (!file.startsWith(ROOT)) return res.writeHead(403).end();
    fs.stat(file, (err, st) => {
      if (err) return res.writeHead(404).end("Not found");
      const type = TYPES[path.extname(file)] || "application/octet-stream";
      const range = req.headers.range;
      if (range) {
        const [s, e] = range.replace("bytes=", "").split("-");
        const start = +s;
        const end = e ? +e : st.size - 1;
        res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${st.size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1 });
        fs.createReadStream(file, { start, end }).pipe(res);
      } else {
        res.writeHead(200, { "Content-Type": type, "Content-Length": st.size, "Accept-Ranges": "bytes" });
        fs.createReadStream(file).pipe(res);
      }
    });
  })
  .listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}`));
