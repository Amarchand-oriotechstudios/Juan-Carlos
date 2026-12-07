// Minimal dependency-free static dev server for this site.
// Supports: clean URLs (/about/ -> /about/index.html), --port / --host flags.
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const args = process.argv.slice(2);
function arg(name, fallback) {
  const i = args.indexOf(name);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
}
const PORT = Number(arg("--port", process.env.PORT || 3000));
const HOST = arg("--host", "0.0.0.0");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".json": "application/json",
  ".woff2": "font/woff2",
};

http
  .createServer((req, res) => {
    let urlPath = decodeURIComponent(req.url.split("?")[0]);
    let file = path.join(ROOT, urlPath);

    if (urlPath.endsWith("/")) file = path.join(file, "index.html");
    if (!fs.existsSync(file) && !path.extname(urlPath)) {
      // try /path/index.html and /path.html
      if (fs.existsSync(path.join(ROOT, urlPath, "index.html")))
        file = path.join(ROOT, urlPath, "index.html");
      else if (fs.existsSync(file + ".html")) file = file + ".html";
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      fs.createReadStream(path.join(ROOT, "404.html")).pipe(res);
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, HOST, () => {
    console.log(`Serving Juan Carlos site at http://${HOST}:${PORT}/`);
  });
