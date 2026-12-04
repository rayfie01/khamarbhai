import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve("out");
const previewPort = Number(process.env.KHAMAR_PREVIEW_PORT ?? 3107);
const previewHost = process.env.KHAMAR_PREVIEW_HOST ?? "127.0.0.1";
http
  .createServer((req, res) => {
    let p = path.resolve(
      root,
      "." + decodeURIComponent((req.url || "/").split("?")[0]),
    );
    if (!p.startsWith(root + path.sep) && p !== root) {
      res.writeHead(403);
      res.end();
      return;
    }
    if (fs.existsSync(p) && fs.statSync(p).isDirectory())
      p = path.join(p, "index.html");
    if (!fs.existsSync(p)) {
      res.writeHead(404);
      res.end();
      return;
    }
    const type = {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "application/javascript",
      ".svg": "image/svg+xml",
      ".woff2": "font/woff2",
      ".webp": "image/webp",
    };
    res.setHeader(
      "Content-Type",
      type[path.extname(p)] || "application/octet-stream",
    );
    fs.createReadStream(p).pipe(res);
  })
  .listen(previewPort, previewHost, () =>
    console.log(`Static preview http://${previewHost}:${previewPort}`),
  );
