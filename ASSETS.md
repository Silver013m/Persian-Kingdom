# Persian Kingdom — troop models and animation assets

## Rigged battle characters

The battle scene uses Gobkit's free medieval character packs. The selected GLB files are rigged humanoids with independent named animation clips at 30 FPS. The source catalogue marks these assets CC0 1.0, including commercial use, with no attribution required.

| In-game role | Character model | Animation clips | Source |
|---|---|---|---|
| Persian infantry / spearmen | Footman | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/Footman.glb |
| Persian archers | Archer | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/Archer.glb |
| Persian elite infantry | HeavyWarrior | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human003/HeavyWarrior.glb |
| Enemy infantry | PalaceHalberdier | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human013/PalaceHalberdier.glb |
| Enemy ranged troops | CourtCrossbowman | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human013/CourtCrossbowman.glb |
| Enemy heavy infantry | LadyKnight | Idle, Walk, Run, Death, Hit, Attack, Special | https://gobkit.com/freebies/human013/LadyKnight.glb |

## Runtime animation

- Each unit receives its own skeleton-safe clone and THREE.AnimationMixer.
- Movement selects Walk; stationary units select Idle; combat selects Attack and Hit; defeated units play Death.
- Animation state transitions cross-fade to reduce abrupt pose changes.
- The model loader first checks local ./models/*.glb assets, then falls back to the original hosted GLB URL.
- The APK workflow downloads all six models and packages them under assets/models/, so the Android build can play them offline from first launch.
- The PWA service worker caches successful model downloads from gobkit.com for later offline play. A first PWA launch still needs a connection to download the character files.
- Cavalry retains its existing procedural horse-and-rider model for now.

## Loader and fallback

The game uses the repository's local legacy GLTFLoader (Three.js r147 loader API) alongside the existing global Three.js build. Skeleton-aware cloning is required for independent animation on multiple copies of a skinned character. If a rigged model cannot be loaded, the original procedural troop visuals remain as a fallback.

## Licensing

Gobkit's public asset catalogue identifies the selected models as CC0 1.0 (public domain dedication), free for commercial and personal use without required attribution. Source catalogue: https://gobkit.com/api/free
