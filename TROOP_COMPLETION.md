# Persian Kingdom — troop completion programme

This is the active work plan for the troop visual overhaul. The APK release is intentionally gated until every acceptance criterion below is met.

## Parallel workstreams

| Track | Scope | Current state | Acceptance gate |
|---|---|---|---|
| 1. Character design | Face variation, hair, beards, proportions, readable silhouettes | Advanced: replaced the flat face card with layered 3D head, jaw, cheek, ear, eye, eyelid, brow, nose, lip, beard and crease geometry; six skin palettes, multiple hair/beard variants, geometry batching into one face mesh per soldier and distance LOD. Still procedural, not scanned photoreal heads; visual acceptance remains open | Close-up screenshots on every troop role show correctly aligned, distinct faces with no clipping |
| 2. Historical equipment | Armour, helmets, textiles, shields, weapons, materials and attachment fit | In progress: role/faction-specific equipment pass added; final asset fit still needs review | No floating/clipping equipment; weapon and shield silhouette matches role |
| 3. Faction identity | Persian and opposing army colour, shape, insignia and kit | Improved: Persian rosette and opposing cross insignia added to chest/shield with distinct palettes and headgear; full faction art pass still needs close-up review | Both armies are identifiable at normal gameplay zoom without relying only on colour |
| 4. Cavalry | Horse body, tack, rider equipment, rig and gait | Improved: a 7.3k-triangle CC BY 4.0 animated horse with Idle/Walk/Run is integrated, rider/tack follow its animated body node and procedural horse is fallback; a true Trot/Death clip and close-up gait QA remain | Walk/trot/gallop, turning, attack and death tested without foot sliding |
| 5. Animation | Idle, walk, run, attack, defend, hit, death and role-specific actions | Improved: clip-name aliases, missing-clip procedural fallback, cross-fades, shielded Defend state and distance-based mixer update throttling; source-specific combat clips and visual QA remain | All required clips play and cross-fade correctly for each unit type |
| 6. Performance and QA | Mobile budgets, LOD, draw calls, offline loading, memory and regression checks | Improved: distant animation update throttling, static CI checks and service-worker fix preserving the separately cached NOAA elevation grid; physical-device profiling remains outstanding | Stable battle scene on target Android device with all models loaded offline |
| 7. Release packaging | Freeze assets, package offline, version, build and install verification | BLOCKED by design until tracks 1–6 pass | Only then run the APK workflow and perform device installation test |

## Current implementation boundaries

- Six rigged humanoid GLB sources remain the current animated base set. They are useful for animation integration but are not yet photorealistic historical character models.
- The Persian-inspired face and equipment details are procedural overlays, not high-resolution sculpted heads or physically simulated garments. Skin tone, hair, beard and facial texture now vary by troop instance, but this is not photoreal scanned facial art.
- Cavalry now loads a lightweight node-animated horse GLB (Idle/Walk/Run), with a procedural fallback; the mount is not a skinned horse rig and still needs in-game fit and gait review.
- CC0 static models can be used as visual references or static props, but must not replace rigged units until they have a compatible skeleton and verified animation clips.
- No APK is to be generated during the completion phase. The APK workflow is manual-only until the release gate is explicitly opened.
- Animation playback now resolves common clip-name variants, includes a shielded Defend state and falls back to procedural motion when a requested source clip is absent. Distant character and horse mixers update less frequently to reduce mobile CPU cost.
- The cavalry loader, offline PWA cache and manual APK workflow now include the lightweight Vinish.Dev horse GLB. The asset is under CC BY 4.0 and is credited in ASSETS.md.
- Faction-specific chest/shield insignia have been added, and distant face textures are hidden to reduce unnecessary draw calls.
- Service-worker activation now preserves the separate NOAA elevation-data cache instead of deleting it during an app update. Android metadata and in-game labels are aligned to version 1.8.5; the offline cache is v39.

## Release gate checklist

- [ ] Character models and faces approved
- [ ] Equipment and weapon attachment approved
- [ ] Persian/opposing faction identity approved
- [ ] Cavalry rig and gait approved
- [ ] All required animations verified
- [ ] Mobile performance and offline QA passed
- [ ] Release APK built, inspected and installed on a physical Android device


## Asset research

Candidate models, animation libraries, licensing notes and mobile constraints are tracked in [TROOP_ASSET_RESEARCH.md](TROOP_ASSET_RESEARCH.md). No static model is allowed to replace a rigged combat unit until it has a verified skeleton and animation set.
