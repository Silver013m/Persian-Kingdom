#!/usr/bin/env python3
"""Convert NOAA ETOPO sampled CSV values into a compact offline JS asset."""
import base64
import csv
import math
import pathlib
import struct
import sys

source = pathlib.Path(sys.argv[1])
target = pathlib.Path(sys.argv[2])
values = []
with source.open("r", encoding="utf-8-sig", newline="") as stream:
    for row in csv.reader(stream):
        if not row or row[0].lstrip().startswith("#"):
            continue
        try:
            value = float(row[-1])
        except (ValueError, IndexError):
            continue
        if not math.isfinite(value):
            raise SystemExit("ETOPO contains a non-finite elevation value")
        rounded = int(round(value))
        if rounded < -32768 or rounded > 32767:
            raise SystemExit(f"Elevation out of Int16 range: {rounded}")
        values.append(rounded)

expected = 720 * 360
if len(values) != expected:
    raise SystemExit(f"Expected {expected} ETOPO samples, got {len(values)}")

raw = struct.pack("<" + "h" * len(values), *values)
encoded = base64.b64encode(raw).decode("ascii")
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(
    "/* NOAA NCEI ETOPO 2022: 0.5-degree sampled global elevation grid. */\n"
    "window.PK_ELEVATION_GRID=(()=>{\n"
    f' const b=atob("{encoded}");\n'
    " const bytes=new Uint8Array(b.length);\n"
    " for(let i=0;i<b.length;i++)bytes[i]=b.charCodeAt(i);\n"
    " const view=new DataView(bytes.buffer),values=new Int16Array(259200);\n"
    " for(let i=0;i<values.length;i++)values[i]=view.getInt16(i*2,true);\n"
    " return values;\n"
    "})();\n",
    encoding="utf-8",
)
print(f"Packed {len(values)} ETOPO elevations into {target} ({len(raw)} binary bytes, {len(encoded)} base64 chars)")
