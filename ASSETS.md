# Persian Kingdom — troop models, equipment and animation assets

## Rigged battle characters

The battle scene uses Gobkit's free medieval character packs. The selected GLB files are rigged humanoids with independent named animation clips at 30 FPS. The source catalogue marks these assets CC0 1.0, including commercial use, with no attribution required.

| In-game role | Character model | Animation clips | Source |
|---|---|---|---|
| Persian infantry / spearmen | Footman | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/Footman.glb |
| Persian archers | Archer | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/Archer.glb |
| Persian elite infantry | HeavyWarrior | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/HeavyWarrior.glb |
| Enemy infantry | PalaceHalberdier | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human013/PalaceHalberdier.glb |
| Enemy ranged troops | CourtCrossbowman | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human013/CourtCrossbowman.glb |
| Enemy heavy infantry | KnightCaptain | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/KnightCaptain.glb |

## Cavalry horse model

- Cavalry now loads the lightweight Vinish.Dev Horse GLB (about 7,344 triangles / 363 KB) with Idle, Walk and Run node-animation clips.
- The model is cloned per horse; the rider and tack group is attached to the horse's animated body node so it follows the body gait. The procedural horse remains as a fallback if the GLB is unavailable.
- The APK workflow packages the horse as `assets/models/horse.glb` and validates its three clips and 1 MB size budget before a release build.
- The PWA caches the model from `models.vinish.dev` so it remains available offline after the first successful download.
- Required attribution: “Horse” by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0.

## Historical equipment pass

The game now layers Achaemenid-inspired equipment onto the rigged base characters at runtime:

- Persian soft felt caps / fillets with contrasting bands and fluted detailing.
- Elite scale cuirasses with individually instanced scale plates, shoulder pieces and leather belts.
- Woven mantle, cloak border, bracers, pouches and short akinakes sidearms.
- Sparabara-style wicker shields with visible woven lattice and reinforced rims.
- Archer bow, back-mounted quiver and arrow shafts; enemy ranged units receive a crossbow-like profile.
- Spear shafts, leaf-like metal points and butt fittings for infantry.
- Enemy troops use darker iron-toned headgear, armour and equipment to keep faction silhouettes distinct; Persian rosette and opposing cross insignia are added to chest and shield surfaces.
- Cavalry uses the low-poly animated horse body with the existing rider, saddle rug, fringe, girth straps, bridle, reins, rider's bow case and javelins; procedural horse anatomy remains as a fallback.

The design references are based on Achaemenid/Median clothing and military equipment evidence: headbands and several cap types, trousers and tunics, scale armour, bows, quivers, spears, wicker shields, and cavalry tack. The exact equipment varied by unit, period and region; the game uses a coherent visual interpretation rather than claiming every soldier wore identical kit.

## Runtime animation

- Each humanoid unit receives its own skeleton-safe clone and THREE.AnimationMixer.
- Movement selects Walk; stationary units select Idle; combat selects Attack and Hit; defeated units play Death.
- Animation state transitions cross-fade to reduce abrupt pose changes.
- The model loader first checks local ./models/*.glb assets, then falls back to the original hosted GLB URL.
- The APK workflow downloads all six models and packages them under assets/models/, so the Android build can play them offline from first launch.
- The PWA service worker caches successful model downloads from gobkit.com and models.vinish.dev for later offline play. A first PWA launch still needs a connection to download the character files.
- Cavalry now uses a separate animated horse GLB with Idle, Walk and Run node clips; it is not a skinned skeletal horse, and the rider remains a separate procedural assembly.

## Loader and fallback

The game uses the repository's local legacy GLTFLoader (Three.js r147 loader API) alongside the existing global Three.js build. Skeleton-aware cloning is required for independent animation on multiple copies of a skinned character. The Android asset-copy task includes gltf-loader.js and all six humanoid GLB files plus the horse GLB. If a rigged model cannot be loaded, the original procedural troop visuals remain as a fallback.

## Licensing

Gobkit's public asset catalogue identifies the selected models as CC0 1.0 (public domain dedication), free for commercial and personal use without required attribution. Source catalogue: https://gobkit.com/api/free


## Current troop-completion status (1.8.5 workstream)

The current procedural equipment pass has been expanded to distinguish archers from melee troops, elite armour from lighter tunics, wicker-shield formations from sword-and-shield troops, and Persian bronze/red details from opposing iron/blue-grey details. The current base humanoid GLBs remain stylized rigged models; procedural faces now use layered 3D geometry for the head, jaw, cheeks, ears, eyes, eyelids, brows, nose, lips, moustache, beard and age marks, merged into one vertex-coloured mesh per soldier to keep draw-call growth under control. Skin, hair and beard variants are assigned per troop, and face detail is distance-culled. This is a substantial upgrade from the previous flat facial card, but it is still procedural rather than scanned photoreal head art and awaits close-up runtime review.

See [TROOP_COMPLETION.md](TROOP_COMPLETION.md) for the parallel workstreams, acceptance criteria and APK release gate.
