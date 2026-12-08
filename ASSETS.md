# Persian Kingdom — troop model assets

The battle scene now supports three external CC0 GLB character assets:

| Role | Asset | Triangles | License | Source |
|---|---|---:|---|---|
| Persian infantry / immortals / spearmen | Ancient Persian Warrior | 19,480 | CC0 1.0 | https://mint.gg/free-3d-models/ancient-persian-warrior |
| Persian archers | Medieval Archer Character | 19,672 | CC0 1.0 | https://mint.gg/free-3d-models/medieval-archer-character |
| Enemy infantry | Roman Legionary Soldier | 19,122 | CC0 1.0 | https://mint.gg/free-3d-models/roman-legionary-soldier |

The GLB files include embedded textures. The game uses the repository's local legacy GLTFLoader (Three.js r147 loader API) alongside the existing global Three.js build. The service worker precaches the loader and caches successful GLB responses from Mint, so after each model has loaded successfully once while online it can be reused offline.

Important limitations:
- These three source models are static meshes, not rigged characters. The existing game movement/combat logic still moves the whole character root, but does not animate individual limbs.
- Cavalry keeps its existing procedural horse-and-rider model.
- If the remote model or GLTFLoader has not been cached yet, the game falls back to its built-in procedural troop models.
- The model files are hosted by Mint and are not yet copied into this repository as binary assets. For a fully self-contained APK/PWA install with no first-run network requirement, download the GLBs and place them in the game's local assets directory before packaging.
