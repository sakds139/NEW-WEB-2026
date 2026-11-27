import json
import sqlite3
from pathlib import Path

root = Path(__file__).resolve().parent.parent

for relative_path in ("package.json", "public/manifest.webmanifest"):
    with (root / relative_path).open("r", encoding="utf-8") as handle:
        json.load(handle)

database = sqlite3.connect(":memory:")
database.executescript((root / "migrations/0001_initial.sql").read_text(encoding="utf-8"))

expected_tables = {
    "users",
    "offerings",
    "payments",
    "prayers",
    "fortune_sticks",
    "fortune_logs",
    "activities",
    "events",
    "sponsors",
    "ads",
    "audit_logs",
}
tables = {
    row[0]
    for row in database.execute(
        "SELECT name FROM sqlite_master WHERE type = 'table'"
    )
}

missing = expected_tables - tables
if missing:
    raise SystemExit(f"Missing tables: {sorted(missing)}")

print("JSON validation passed")
print("SQL migration validation passed")
print(f"Validated {len(tables)} tables")
