from pathlib import Path
from datetime import datetime
import re
import shutil
import sys

file = Path("src/App.tsx")
source = file.read_text()

# Only modify the existing Product type and products array.
type_match = re.search(r'type Product = \{.*?\n\}', source, re.S)
array_start = source.find('const products: Product[] = [')
array_end = source.find('\n]', array_start)

if not type_match or array_start == -1 or array_end == -1:
    sys.exit("STOP: Could not safely identify the Product type or products array. No changes made.")

product_type = type_match.group()
array_text = source[array_start:array_end + 2]

entries = list(re.finditer(r'\{ name: "[^"]+".*?\}', array_text))

if len(entries) != 30:
    sys.exit(f"STOP: Expected 30 asset entries, found {len(entries)}. No changes made.")

minimums = [
    10, 25, 40, 60, 75, 100, 150, 200, 300, 500,
    700, 1000, 1500, 2500, 3500, 5000, 7000, 9000,
    12000, 15000, 20000, 25000, 30000, 40000, 50000,
    60000, 75000, 90000, 125000, 150000
]

maximums = [
    23, 37, 57, 70, 90, 140, 190, 280, 450, 650,
    950, 1400, 2000, 3000, 4500, 6500, 8500, 11000,
    14500, 18000, 24000, 29000, 36000, 47000, 58000,
    70000, 85000, 110000, 145000, 200000
]

# Confirm every maximum is below the next minimum.
for i in range(29):
    if maximums[i] >= minimums[i + 1]:
        sys.exit(f"STOP: Investment limit conflict between assets {i + 1} and {i + 2}. No changes made.")

updated_entries = []

for i, match in enumerate(entries):
    entry = match.group()

    if 'maxAmount:' in entry:
        sys.exit(f"STOP: Asset {i + 1} already has maxAmount. No changes made.")

    entry = re.sub(
        r'minAmount:\s*\d+',
        f'minAmount: {minimums[i]}',
        entry,
        count=1
    )

    entry = re.sub(
        r'minAmount:\s*\d+',
        f'minAmount: {minimums[i]}, maxAmount: {maximums[i]}',
        entry,
        count=1
    )

    if entry == match.group():
        sys.exit(f"STOP: Could not update asset {i + 1}. No changes made.")

    updated_entries.append((match.start(), match.end(), entry))

for start, end, replacement in reversed(updated_entries):
    array_text = array_text[:start] + replacement + array_text[end:]

new_type = product_type.replace(
    '  minAmount: number',
    '  minAmount: number\n  maxAmount: number',
    1
)

if new_type == product_type:
    sys.exit("STOP: Could not update Product type. No changes made.")

new_source = source[:array_start] + array_text + source[array_end + 2:]
new_source = new_source[:type_match.start()] + new_type + new_source[type_match.end():]

backup = file.with_name(
    f"App.tsx.before-asset-limits-{datetime.now().strftime('%Y%m%d-%H%M%S')}"
)
shutil.copy2(file, backup)
file.write_text(new_source)

print("SUCCESS: Updated all 30 existing assets.")
print(f"Backup saved to: {backup}")
print()
for i, (minimum, maximum) in enumerate(zip(minimums, maximums), 1):
    print(f"Asset {i:02}: minimum ${minimum:,} | maximum ${maximum:,}")
