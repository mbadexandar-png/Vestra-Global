from pathlib import Path
from datetime import datetime
import re
import shutil
import sys

file = Path("src/App.tsx")
source = file.read_text()

# Match each asset object on its own line.
pattern = re.compile(r'^\s*\{ name: "([^"]+)".*?maturityDays:\s*(\d+)', re.M)
matches = list(pattern.finditer(source))

if len(matches) != 30:
    sys.exit(f"STOP: Expected 30 assets, found {len(matches)}. No changes made.")

maturities = [
    7, 9, 11, 14, 16, 18, 21, 10, 12, 15,
    17, 20, 22, 25, 28, 30, 14, 21, 7, 18,
    24, 12, 27, 16, 23, 29, 19, 26, 11, 30
]

# Replace only the maturityDays number in each matched asset.
updated = source
for match, days in reversed(list(zip(matches, maturities))):
    old_value = match.group(2)
    start, end = match.span(2)
    updated = updated[:start] + str(days) + updated[end:]

if updated == source:
    sys.exit("STOP: No changes were made.")

backup = file.with_name(
    f"App.tsx.before-maturities-{datetime.now().strftime('%Y%m%d-%H%M%S')}"
)
shutil.copy2(file, backup)
file.write_text(updated)

print("SUCCESS: Updated maturity periods for all 30 assets.")
print(f"Backup saved: {backup}")
