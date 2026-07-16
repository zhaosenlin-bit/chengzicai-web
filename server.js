const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const net = require("net");

const rootDir = __dirname;
const preferredPort = Number(process.env.PORT || 8080);
const maxPortAttempts = 20;
const host = "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".wasm": "application/wasm",
  ".mp4": "video/mp4",
  ".txt": "text/plain; charset=utf-8"
};

function safePathname(requestUrl) {
  const parsed = url.parse(requestUrl);
  const pathname = decodeURIComponent(parsed.pathname || "/");
  const normalized = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  return normalized === path.sep ? "/index.html" : normalized;
}

function resolveFile(targetPath) {
  const fullPath = path.join(rootDir, targetPath);
  if (!fullPath.startsWith(rootDir)) {
    return null;
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    return fullPath;
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
    const indexPath = path.join(fullPath, "index.html");
    if (fs.existsSync(indexPath)) {
      return indexPath;
    }
  }

  return null;
}

const server = http.createServer((req, res) => {
  const pathname = safePathname(req.url);
  const target = resolveFile(pathname);

  if (!target) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(target).toLowerCase();
  const contentType = mimeTypes[ext] || "application/octet-stream";

  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });

  fs.createReadStream(target).pipe(res);
});

function canUsePort(port) {
  return new Promise((resolve) => {
    const tester = net.createServer();

    tester.once("error", () => resolve(false));
    tester.once("listening", () => {
      tester.close(() => resolve(true));
    });

    tester.listen(port, host);
  });
}

async function findAvailablePort(startPort) {
  for (let offset = 0; offset < maxPortAttempts; offset += 1) {
    const candidate = startPort + offset;
    // Check the IPv4 loopback first so we can gracefully skip busy ports.
    // The actual HTTP server still binds normally afterward.
    // This avoids crashing with EADDRINUSE on common local dev ports.
    // eslint-disable-next-line no-await-in-loop
    if (await canUsePort(candidate)) {
      return candidate;
    }
  }

  throw new Error(`No available port found between ${startPort} and ${startPort + maxPortAttempts - 1}`);
}

async function start() {
  const port = await findAvailablePort(preferredPort);

  server.listen(port, host, () => {
    const suffix = port === preferredPort ? "" : ` (preferred ${preferredPort} was busy)`;
    console.log(`Universe Explorer running at http://${host}:${port}${suffix}`);
  });
}

server.on("error", (error) => {
  console.error("Server failed to start:", error.message);
  process.exit(1);
});

start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
