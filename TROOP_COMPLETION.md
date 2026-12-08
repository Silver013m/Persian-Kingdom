# Persian Kingdom — troop completion programme

This is the active work plan for the troop visual overhaul. The APK release is intentionally gated until every acceptance criterion below is met.

## Parallel workstreams

| Track | Scope | Current state | Acceptance gate |
|---|---|---|---|
| 1. Character design | Face variation, hair, beards, proportions, readable silhouettes | In progress: layered procedural face detail is present; photoreal replacement heads are not yet integrated | Close-up screenshots show distinct, coherent faces on every troop role |
| 2. Historical equipment | Armour, helmets, textiles, shields, weapons, materials and attachment fit | In progress: role/faction-specific equipment pass added; final asset fit still needs review | No floating/clipping equipment; weapon and shield silhouette matches role |
| 3. Faction identity | Persian and opposing army colour, shape, insignia and kit | In progress: separate palette, headgear and shield treatments; full faction art pass pending | Both armies are identifiable at normal gameplay zoom without relying only on colour |
| 4. Cavalry | Horse body, tack, rider equipment, rig and gait | In progress: custom horse/rider and procedural gait exist; production-quality skinned horse asset is pending | Walk/trot/gallop, turning, attack and death tested without foot sliding |
| 5. Animation | Idle, walk, run, attack, defend, hit, death and role-specific actions | In progress: current rigged units provide basic clips; per-role retargeting and combat-state QA pending | All required clips play and cross-fade correctly for each unit type |
| 6. Performance and QA | Mobile budgets, LOD, draw calls, offline loading, memory and regression checks | In progress: GLB rig/clip validation exists in APK workflow; automated static troop checks added separately | Stable battle scene on target Android device with all models loaded offline |
| 7. Release packaging | Freeze assets, package offline, version, build and install verification | BLOCKED by design until tracks 1–6 pass | Only then run the APK workflow and perform device installation test |

## Current implementation boundaries

- Six rigged humanoid GLB sources remain the current animated base set. They are useful for animation integration but are not yet photorealistic historical character models.
- The Persian-inspired face and equipment details are procedural overlays, not high-resolution sculpted heads or physically simulated garments.
- Cavalry currently uses a procedural horse/rider construction; it is not yet a production skinned horse character.
- CC0 static models can be used as visual references or static props, but must not replace rigged units until they have a compatible skeleton and verified animation clips.
- No APK is to be generated during the completion phase. The APK workflow is manual-only until the release gate is explicitly opened.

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
