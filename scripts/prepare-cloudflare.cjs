const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "dist-cloudflare");

const filesToCopy = [
  "index.html",
  "gallery.html",
  "planets.html",
  "sky.html",
  "stories.html",
  "favicon.svg",
  "_headers"
];

const directoriesToCopy = [
  "assets",
  "css",
  "data",
  "js",
  "pages"
];

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function removeDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function copyFile(relativePath) {
  const sourcePath = path.join(rootDir, relativePath);
  const targetPath = path.join(outputDir, relativePath);
  ensureDir(path.dirname(targetPath));
  fs.copyFileSync(sourcePath, targetPath);
}

function copyDirectory(relativePath) {
  const sourcePath = path.join(rootDir, relativePath);
  const targetPath = path.join(outputDir, relativePath);
  fs.cpSync(sourcePath, targetPath, { recursive: true });
}

removeDir(outputDir);
ensureDir(outputDir);

for (const relativePath of filesToCopy) {
  copyFile(relativePath);
}

for (const relativePath of directoriesToCopy) {
  copyDirectory(relativePath);
}

console.log(`Prepared Cloudflare deploy directory at ${outputDir}`);
