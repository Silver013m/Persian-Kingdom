#!/usr/bin/env python3
"""Static guardrails for Persian Kingdom troop completion; does not build an APK."""
from pathlib import Path
import re
html = Path("index.html").read_text(encoding="utf-8")
checks = {
    "face detail function": r"function\s+addTroopFace\s*\(",
    "historical equipment pass": r"function\s+addHistoricalEquipment\s*\(",
    "cavalry detail pass": r"function\s+addCavalryDetails\s*\(",
    "rigged model cloning": r"function\s+cloneRiggedModel\s*\(",
    "animation state handler": r"function\s+playTroopAnimation\s*\(",
    "battle animation update": r"function\s+updateBattleAnimations\s*\(",
}
for label, pattern in checks.items():
    if not re.search(pattern, html):
        raise SystemExit(f"FAIL: missing {label}")
    print(f"PASS: {label}")
required_clips = ["Idle", "Walk", "Run", "Death", "Hit", "Attack"]
for clip in required_clips:
    if clip.lower() not in html.lower():
        raise SystemExit(f"FAIL: animation state {clip} is not referenced")
print("PASS: core animation states are referenced")
for token in ["enemyArcher", "enemyHeavy", "sparabara", "takabara", "cavalry"]:
    if token not in html:
        raise SystemExit(f"FAIL: missing troop/faction role {token}")
print("PASS: faction and troop roles are represented")
workflow = Path(".github/workflows/build-apk.yml").read_text(encoding="utf-8")
if re.search(r"^\s+push:", workflow, re.M):
    raise SystemExit("FAIL: APK workflow must not auto-build during troop completion")
if "workflow_dispatch:" not in workflow:
    raise SystemExit("FAIL: manual APK release trigger missing")
print("PASS: APK packaging remains manual-only")
