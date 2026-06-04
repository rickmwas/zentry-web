import fs from "fs";
import path from "path";

const BASE_URL = "https://raw.githubusercontent.com/adrianhajdin/award-winning-website/main/public";

const assets = [
  // Fonts
  "fonts/circularweb-book.woff2",
  "fonts/general.woff2",
  "fonts/robert-medium.woff2",
  "fonts/robert-regular.woff2",
  "fonts/zentry-regular.woff2",
  // Audio
  "audio/loop.mp3",
  // Images
  "img/about.webp",
  "img/contact.webp",
  "img/entrance.webp",
  "img/hero-1.webp",
  "img/gallery-1.webp",
  "img/gallery-2.webp",
  "img/gallery-3.webp",
  "img/gallery-4.webp",
  "img/swordman.webp",
  "img/swordman-partial.webp",
  // Videos
  "videos/hero-1.mp4",
  "videos/hero-2.mp4",
  "videos/hero-3.mp4",
  "videos/hero-4.mp4",
  "videos/feature-1.mp4",
  "videos/feature-2.mp4",
  "videos/feature-3.mp4",
  "videos/feature-4.mp4",
  "videos/feature-5.mp4",
];

async function downloadFile(url, dest) {
  const dir = path.dirname(dest);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }

  const buffer = await response.arrayBuffer();
  fs.writeFileSync(dest, Buffer.from(buffer));
  console.log(`Downloaded: ${dest}`);
}

async function main() {
  console.log("Starting asset downloads from adrianhajdin/award-winning-website repository...");
  for (const asset of assets) {
    const url = `${BASE_URL}/${asset}`;
    const dest = path.join("public", asset);
    try {
      await downloadFile(url, dest);
    } catch (err) {
      console.error(`Error downloading ${asset}:`, err.message);
    }
  }
  console.log("Asset download execution completed.");
}

main();
