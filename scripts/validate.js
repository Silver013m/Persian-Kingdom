const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");
const regions = html.match(/const regions=\[([\s\S]*?)\];/);
if (!regions) throw new Error("Region dataset not found");
const count = [...regions[1].matchAll(/"[^"]*"/g)].length;
if (count !== 120) throw new Error(`Expected 120 regions, found ${count}`);
const script = html.match(/<script>([\s\S]*?)<\/script>/);
if (!script) throw new Error("Game script not found");
new Function(script[1]);
for (const file of ["three.min.js", "sw.js", "manifest.webmanifest", "icon.svg", "data/world-map.js", "data/admin-regions.js"]) {
  if (!fs.existsSync(file) || fs.statSync(file).size < 100) throw new Error(`Missing or empty offline asset: ${file}`);
}
if (!html.includes('"./three.min.js"')) throw new Error("Local Three.js loader is missing");
if (html.includes("cdn.jsdelivr.net") || html.includes("unpkg.com")) throw new Error("External CDN dependency remains in the game");
if (!html.includes('navigator.serviceWorker.register("./sw.js")')) throw new Error("Offline service worker registration is missing");
if (!html.includes('rel="manifest"')) throw new Error("PWA manifest link is missing");
JSON.parse(fs.readFileSync("manifest.webmanifest", "utf8"));
const geoScript = fs.readFileSync("data/world-map.js", "utf8");
if (!geoScript.startsWith("window.PK_WORLD_MAP=")) throw new Error("Geographic map script is invalid");
const map = JSON.parse(geoScript.slice("window.PK_WORLD_MAP=".length).trim().replace(/;$/, ""));
if (map.type !== "FeatureCollection" || !Array.isArray(map.layers) || map.layers.length !== 3 || !html.includes("makeGeoBackdrop()") || !html.includes('<script src="./data/world-map.js"></script>')) {
  throw new Error("Natural Earth map data is invalid");
}
if (!html.includes('powerPreference:"low-power"') || !html.includes("renderer.shadowMap.enabled=false") || !html.includes("animatedWaterMaterials")) throw new Error("Mobile performance optimizations are missing");
if (!html.includes("const regionCoordinates=") || !html.includes("function buildRegionCells()") || !html.includes("function clipVoronoi(")) throw new Error("Geographic territory system is missing");
if (html.includes("CylinderGeometry(1.49") || html.includes("cols=[6,8,10")) throw new Error("Hex map geometry remains");
const coordinates = html.match(/const regionCoordinates=(\[\[[\s\S]*?\]\]);/);
if (!coordinates || JSON.parse(coordinates[1]).length !== 120) throw new Error("Expected 120 geographic region anchors");
if (!html.includes("raycaster.intersectObjects(regionMeshes)") || !html.includes("regionNeighbors[a].push(b)")) throw new Error("Geographic selection or adjacency is missing");
const adminScript = fs.readFileSync("data/admin-regions.js", "utf8");
if (!adminScript.startsWith("window.PK_ADMIN_MAP=")) throw new Error("Admin region data is invalid");
const adminMap = JSON.parse(adminScript.slice("window.PK_ADMIN_MAP=".length).trim().replace(/;$/, ""));
if (adminMap.features.length !== 120 || adminMap.features.some(f => !f.geometry || !f.properties.neighbors)) throw new Error("Expected 120 selectable real-world country polygons with adjacency data");
if (!html.includes('<script src="./data/admin-regions.js"></script>') || !html.includes("ShapeGeometry(shape)") || html.includes("CylinderGeometry(1.49,1.43,.34,6)")) throw new Error("Hex grid has not been replaced by geographic polygons");
console.log("Validation passed: 120 geographic polygon regions, adjacency, offline assets, and mobile performance settings.");
