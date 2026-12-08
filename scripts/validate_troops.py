#!/usr/bin/env python3
"""Static guardrails for Persian Kingdom troop completion; does not build an APK."""
from pathlib import Path
import re
html = Path("index.html").read_text(encoding="utf-8")
checks = {
    "face detail function": r"function\s+addTroopFace\s*\(",
    "3D face geometry": r"function\s+addThreeDimensionalFaceDetails\s*\(",
    "face geometry batching": r"function\s+mergeFaceGeometry\s*\(",
    "single face mesh output": r"parent\.userData\.mergedFaceGeometry=true",
    "3D beard geometry": r"new THREE\.ExtrudeGeometry\(shape",
    "3D facial tubes": r"function\s+addFaceTube\s*\(",
    "historical equipment pass": r"function\s+addHistoricalEquipment\s*\(",
    "cavalry detail pass": r"function\s+addCavalryDetails\s*\(",
    "rigged model cloning": r"function\s+cloneRiggedModel\s*\(",
    "animation state handler": r"function\s+playTroopAnimation\s*\(",
    "clip alias resolver": r"function\s+resolveTroopClip\s*\(",
    "battle animation update": r"function\s+updateBattleAnimations\s*\(",
    "distance-based animation LOD": r"distanceSq>900\?\.12:distanceSq>400\?\.06:0",
    "per-unit skin tone variation": r"skinTones=\[",
    "faction insignia": r"function\s+addFactionMark\s*\(",
    "face detail LOD": r"faceGroup\.visible=distanceSq<625",
    "in-game horse attribution": r"vinish\.dev \(CC BY 4\.0\)",
    "animated cavalry asset integration": r"function\s+applyRealisticHorseModel\s*\(",
    "horse animation mixer": r"function\s+playHorseAnimation\s*\(",
    "rider follows animated horse": r"rideAnchor\|\|horse\)\.attach\(root\.userData\.riderGroup\)",
}
for label, pattern in checks.items():
    if not re.search(pattern, html):
        raise SystemExit(f"FAIL: missing {label}")
    print(f"PASS: {label}")
required_clips = ["Idle", "Walk", "Run", "Attack", "Defend", "Hit", "Death"]
for clip in required_clips:
    if clip.lower() not in html.lower():
        raise SystemExit(f"FAIL: animation state {clip} is not referenced")
print("PASS: core animation states are referenced")
for token in ["enemyArcher", "enemyHeavy", "sparabara", "takabara", "cavalry"]:
    if token not in html:
        raise SystemExit(f"FAIL: missing troop/faction role {token}")
if 'models.vinish.dev/animals/horse.glb' not in html or 'models.vinish.dev' not in Path("sw.js").read_text(encoding="utf-8"):
    raise SystemExit("FAIL: animated horse must be available to the PWA loader and cache")
print("PASS: faction, troop roles and animated cavalry asset are represented")
sw = Path("sw.js").read_text(encoding="utf-8")
if "persian-kingdom-v39" not in sw:
    raise SystemExit("FAIL: service-worker cache version was not bumped")
if 'k!=="pk-etopo2022-terrain-v1"' not in sw:
    raise SystemExit("FAIL: service-worker activation must preserve the offline elevation cache")
print("PASS: offline elevation cache survives service-worker updates")
gradle = Path("android/app/build.gradle").read_text(encoding="utf-8")
if "versionCode 13" not in gradle or "versionName '1.8.5'" not in gradle:
    raise SystemExit("FAIL: Android version metadata is inconsistent")
print("PASS: Android version metadata is aligned")
workflow = Path(".github/workflows/build-apk.yml").read_text(encoding="utf-8")
if re.search(r"^\s+push:", workflow, re.M):
    raise SystemExit("FAIL: APK workflow must not auto-build during troop completion")
if "workflow_dispatch:" not in workflow:
    raise SystemExit("FAIL: manual APK release trigger missing")
print("PASS: APK packaging remains manual-only")
