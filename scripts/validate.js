const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/);
if (!script) throw new Error("Game script not found");
new Function(script[1]);
for (const file of ["three.min.js", "sw.js", "manifest.webmanifest", "icon.svg", "data/world-map.js", "data/admin-regions.js"]) {
  if (!fs.existsSync(file) || fs.statSync(file).size < 100) throw new Error("Missing or empty offline asset: " + file);
}
if (!html.includes("const regions=window.PK_ADMIN_MAP.features.map")) throw new Error("Dynamic geographic regions are not connected");
if (!html.includes('<script src="./data/admin-regions.js"></script>')) throw new Error("Geographic region script is not loaded");
if (!html.includes("ShapeGeometry(shape)") || !html.includes("raycaster.intersectObjects(regionMeshes)")) throw new Error("Selectable geographic polygons are missing");
if (html.includes("CylinderGeometry(1.49,1.43,.34,6)") || html.includes("cols=[6,8,10,10,8,6]")) throw new Error("Hex grid geometry remains");
if (!html.includes('powerPreference:"low-power"') || !html.includes("renderer.shadowMap.enabled=false")) throw new Error("Mobile rendering optimizations are missing");
const adminScript = fs.readFileSync("data/admin-regions.js", "utf8");
if (!adminScript.startsWith("window.PK_ADMIN_MAP=")) throw new Error("Admin region data is invalid");
const adminMap = JSON.parse(adminScript.slice("window.PK_ADMIN_MAP=".length).trim().replace(/;$/, ""));
if (adminMap.features.length !== 120) throw new Error("Expected 120 geographic regions, found " + adminMap.features.length);
for (let i = 0; i < adminMap.features.length; i++) {
  const f = adminMap.features[i];
  if (!f.geometry || !f.properties.name_fa || !Array.isArray(f.properties.neighbors)) throw new Error("Invalid geographic region at index " + i);
  if (f.properties.neighbors.some(n => n < 0 || n >= adminMap.features.length || n === i)) throw new Error("Invalid adjacency for region " + i);
}
if (!html.includes('navigator.serviceWorker.register("./sw.js")')) throw new Error("Offline service worker is missing");
JSON.parse(fs.readFileSync("manifest.webmanifest", "utf8"));
console.log("Validation passed: 120 selectable real-world polygons, geographic adjacency, offline assets, and mobile optimizations.");
