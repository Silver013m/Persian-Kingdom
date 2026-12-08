# Troop asset research — 8 December 2026

This document records candidates and technical constraints before importing third-party files. No candidate is integrated merely because its preview looks realistic; each must pass skeleton, animation, licence, file-size and Android-performance checks.

## Candidate sources

### Realistic static historical characters — Mint

- Collection: https://mint.gg/free-3d-models/collection/historical-characters/realistic
- Five realistic historical GLBs are listed at roughly 19.1k–19.7k triangles and 1.4–2.6 MB, under CC0 1.0.
- Useful candidates include Medieval Archer, Medieval Town Guard, Roman Legionary and Spartan Hoplite.
- These are visual-quality references / possible static preview units. Confirm each exact file's rig state before runtime integration; a realistic static mesh cannot be used with the current AnimationMixer skeleton workflow without rigging and weight painting.

### Ancient Persian Warrior — Mint

- Page: https://mint.gg/free-3d-models/ancient-persian-warrior
- CC0 1.0, 2.4 MB, 19,480 triangles, three embedded textures.
- Strong visual reference for Persian shield, spear, armour and purple garment silhouette.
- The published GLB is explicitly static (one mesh, one material, no reported skeleton or animation clips). Do not replace animated infantry with it until rigged and weighted.

### CC0 animation library — EvonX

- Page: https://evonx.ai/tools/free-animations
- Twelve CC0 GLB clips on a 24-bone humanoid rig: Idle, Walk, Run, Jump, Wave, Dance, Punch, Kick, Crouch Idle, Victory, Zombie Walk and Fall Down.
- Potential retarget source for compatible character skeletons. It does not by itself provide historical armour or weapon-specific sword/shield/bow combat; validate pose quality and retargeting before adoption.


### Realistic static head candidates — Mint (CC0)

- Middle Eastern Man Head: 19,110 triangles, about 1.6 MB, three embedded textures, static single mesh; CC0 1.0. Page: https://mint.gg/free-3d-models/middle-eastern-man-head
- Bearded Man Head: 19,334 triangles, about 1.5 MB, three embedded textures, static single mesh; CC0 1.0. Page: https://mint.gg/free-3d-models/bearded-man-head
- Old Man Head: 19,272 triangles, about 1.8 MB, three embedded textures, static single mesh; CC0 1.0. Page: https://mint.gg/free-3d-models/old-man-head
- These are realistic close-up head references, but the published GLBs have no skeleton or skin weights. They are not integrated into battle units: they need correct scale/orientation, head-bone attachment, helmet/hair compatibility and crowd LOD validation first. A static head attached to a head bone would follow head movement but would not provide facial animation.
\n### Low-poly animated horse — Vinish.Dev

- Exact GLB: https://models.vinish.dev/animals/horse.glb
- 7,344 triangles and about 363 KB; CC BY 4.0, free for commercial use with attribution.
- Includes Idle, Walk and Run clips. Its head, tail and segmented legs are animated scene nodes rather than a skinned skeleton, making it much lighter than the higher-detail horse pack.
- Integrated as the cavalry mount; the existing procedural horse remains the fallback. The rider and tack stay as separate scene elements.
- The build workflow and non-packaging CI check verify the GLB container, required clips and 1 MB size ceiling.

### High-detail rigged horse candidates — Vinish.Dev

- Page: https://vinish.dev/free-3d-models/horses
- Twelve GLB horses are listed with Idle, Walk, Trot, Gallop, Graze and Rear clips, under CC BY 4.0.
- Example Arabian Horse: about 102,735 triangles and 4.4 MB; other horses range roughly 75.9k–129.5k triangles and 3.3–5.6 MB.
- The rig includes body, neck, head, jaw, ears, tail and all four legs. Rider attachment is possible on the spine/chest bones.
- Strong visual option for a future close-up hero mount, but too expensive for mass cavalry at full detail. Keep it out of the crowd until a lower LOD is produced and the required attribution is added.

## Integration decision

1. Keep the existing six rigged Gobkit models as the interim animated base until a replacement is fully rigged and validated.
2. Use Mint's Persian and historical models as references for armour, cloth, shields, and silhouettes; do not insert static meshes into animated combat units.
3. Prototype the EvonX CC0 clips on a test clone to evaluate retarget compatibility; do not overwrite existing clips until all six unit models pass.
4. Prototype one Vinish Arabian horse at a reduced triangle budget before using it in a crowd. Preserve the CC BY 4.0 attribution if adopted.
5. Every candidate must be checked for embedded textures, triangle count, skeleton, clip names, scale, facing direction, root motion and mobile frame time.

## Current decision

The low-poly Vinish horse is integrated in the game loader and APK packaging workflow, subject to the new CI download/clip check. Humanoid replacement remains acceptance-gated because the more realistic Persian and historical character models found so far are static or not yet verified against the current rig.
