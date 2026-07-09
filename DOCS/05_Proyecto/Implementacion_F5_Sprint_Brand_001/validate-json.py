"""SPRINT-F5-BRAND-001 - Validate all JSON files in the repo are valid JSON.

Usage: python validate-json.py ROOT
Returns exit code 0 if all valid, 1 if any invalid.
"""
import json
import os
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
EXCLUDE_DIRS = {".git", "BACKUP-pre-brand-001", "node_modules"}
EXCLUDE_FILES = set()

ok_count = 0
bad_count = 0
errors = []

for dirpath, dirnames, filenames in os.walk(ROOT):
    # In-place filter of dirnames to skip excluded dirs
    dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]
    for fn in filenames:
        if not fn.lower().endswith(".json"):
            continue
        if fn in EXCLUDE_FILES:
            continue
        full = os.path.join(dirpath, fn)
        try:
            with open(full, "r", encoding="utf-8") as f:
                json.load(f)
            ok_count += 1
        except json.JSONDecodeError as e:
            bad_count += 1
            rel = os.path.relpath(full, ROOT)
            errors.append(f"  [BAD] {rel}  (line {e.lineno} col {e.colno}): {e.msg}")
        except Exception as e:
            bad_count += 1
            rel = os.path.relpath(full, ROOT)
            errors.append(f"  [BAD] {rel}: {e}")

print(f"=== JSON Validation ===")
print(f"  OK : {ok_count}")
print(f"  BAD: {bad_count}")
if errors:
    print("")
    print("Errores:")
    for e in errors:
        print(e)
    sys.exit(1)
print("Todos los JSON validos.")
sys.exit(0)
