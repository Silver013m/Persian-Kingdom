const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");
const regions = html.match(/const regions=\[([\s\S]*?)\];/);
if (!regions) throw new Error("Region dataset not found");
const count = [...regions[1].matchAll(/"[^"]*"/g)].length;
if (count !== 120) throw new Error(`Expected 120 regions, found ${count}`);
const script = html.match(/<script>([\s\S]*?)<\/script>/);
if (!script) throw new Error("Game script not found");
new Function(script[1]);
for (const file of ["three.min.js", "sw.js", "manifest.webmanifest", "icon.svg", "data/world-map.js"]) {
  if (!fs.existsSync(file) || fs.statSync(file).size < 100) throw new Error(`Missing or empty offline asset: ${file}`);
}
if (!html.includes('"./three.min.js"')) throw new Error("Local Three.js loader is missing");
if (html.includes("cdn.jsdelivr.net") || html.includes("unpkg.com")) throw new Error("External CDN dependency remains in the game");
if (!html.includes('navigator.serviceWorker.register("./sw.js")')) throw new Error("Offline service worker registration is missing");
if (!html.includes('rel="manifest"')) throw new Error("PWA manifest link is missing");
JSON.parse(fs.readFileSync("manifest.webmanifest", "utf8"));
const map = JSON.parse(fs.readFileSync("data/world-map.json", "utf8"));
if (map.type !== "FeatureCollection" || !Array.isArray(map.layers) || map.layers.length === 0 || !html.includes("makeGeoBackdrop()")) {
  throw new Error("Natural Earth map data is invalid");
}
console.log("Validation passed: JavaScript syntax, 120 regions, local Three.js, offline assets and Natural Earth map data.");
