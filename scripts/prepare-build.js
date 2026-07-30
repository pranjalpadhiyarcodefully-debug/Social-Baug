import fs from "fs";
import path from "path";

const publicDir = path.resolve("public");
const outputDir = path.resolve(".output/public");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Copy .htaccess if exists in public
const htaccessPath = path.join(publicDir, ".htaccess");
if (fs.existsSync(htaccessPath)) {
  fs.copyFileSync(htaccessPath, path.join(outputDir, ".htaccess"));
  console.log("Copied .htaccess to .output/public/.htaccess");
}

// Copy api/ directory if exists in public
const apiDir = path.join(publicDir, "api");
const outputApiDir = path.join(outputDir, "api");
if (fs.existsSync(apiDir)) {
  if (!fs.existsSync(outputApiDir)) {
    fs.mkdirSync(outputApiDir, { recursive: true });
  }
  const apiFiles = fs.readdirSync(apiDir);
  for (const file of apiFiles) {
    fs.copyFileSync(path.join(apiDir, file), path.join(outputApiDir, file));
    console.log(`Copied api/${file} to .output/public/api/${file}`);
  }
}

// Copy data/ directory if exists in public (security .htaccess for enquiry storage)
const dataDir = path.join(publicDir, "data");
const outputDataDir = path.join(outputDir, "data");
if (fs.existsSync(dataDir)) {
  if (!fs.existsSync(outputDataDir)) {
    fs.mkdirSync(outputDataDir, { recursive: true });
  }
  const dataFiles = fs.readdirSync(dataDir);
  for (const file of dataFiles) {
    fs.copyFileSync(path.join(dataDir, file), path.join(outputDataDir, file));
    console.log(`Copied data/${file} to .output/public/data/${file}`);
  }
}

console.log("Successfully prepared production build output in .output/public!");
