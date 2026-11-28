from pathlib import Path
import re

path = Path("src/App.tsx")
source = path.read_text()

# Confirm the existing structure before editing anything.
if not re.search(r"type Product\s*=\s*\{", source):
    raise SystemExit("Product type not found. File unchanged.")

if not re.search(r"const products:\s*Product\[\]\s*=", source):
    raise SystemExit("Product list not found. File unchanged.")

if not re.search(r"function ProductGrid\(\s*\{", source):
    raise SystemExit("ProductGrid not found. File unchanged.")

# Asset listings: name, minimum, category, ROI percentage, maturity days.
data = [
("Residential Property Fund",10,"Real Estate",2.0,30),
("Agricultural Produce",10,"Agriculture",2.8,14),
("Motorcycle Fleet",10,"Transport",2.2,14),
("Solar Energy Project",10,"Energy",1.8,30),
("Commercial Property",20,"Real Estate",2.4,30),
("Poultry Farming",20,"Agriculture",3.0,21),
("Delivery Fleet",20,"Logistics",2.5,14),
("Crop Production",35,"Agriculture",3.2,21),
("Land Development",35,"Land",2.0,30),
("Renewable Energy",35,"Energy",2.1,30),
("Warehousing",50,"Logistics",2.6,30),
("Fish Farming",50,"Agriculture",3.4,21),
("Rental Property",50,"Real Estate",2.3,30),
("Agricultural Equipment",80,"Agriculture",2.7,21),
("Commercial Transport",80,"Transport",2.5,14),
("Property Development",100,"Real Estate",2.8,30),
("Farm Expansion",100,"Agriculture",3.1,21),
("Solar Infrastructure",100,"Energy",2.2,30),
("Logistics Infrastructure",200,"Logistics",2.5,30),
("Commercial Land",300,"Land",2.1,30),
("Residential Development",300,"Real Estate",2.6,30),
("Agricultural Estate",500,"Agriculture",3.0,30),
("Commercial Property Development",500,"Real Estate",2.4,30),
("Transport Infrastructure",700,"Transport",2.7,30),
("Renewable Infrastructure",1000,"Energy",2.3,30),
("Industrial Property",1000,"Real Estate",2.5,30),
("Large-Scale Agriculture",1500,"Agriculture",3.2,30),
("Commercial Property Portfolio",2500,"Real Estate",2.4,30),
("Industrial Infrastructure",5000,"Infrastructure",2.2,30),
("Diversified Asset Portfolio",5000,"Multi-asset",2.0,30),
]

def js_string(value):
    import json
    return json.dumps(value, ensure_ascii=False)

items = []

for name, amount, category, roi, days in data:
    if category == "Agriculture":
        image = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
    elif category in ("Transport", "Logistics"):
        image = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800"
    elif category == "Energy":
        image = "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800"
    elif category in ("Land", "Infrastructure"):
        image = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
    elif category == "Multi-asset":
        image = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
    else:
        image = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"

    description = (
        "Investment opportunity information, ownership, risks, fees and "
        "contractual terms must be confirmed before this listing is offered."
    )

    items.append(
        "  { name: " + js_string(name) +
        ", minAmount: " + str(amount) +
        ", category: " + js_string(category) +
        ", image: " + js_string(image) +
        ", location: 'Location to be confirmed'" +
        ", description: " + js_string(description) +
        ", roi: " + str(roi) +
        ", maturityDays: " + str(days) +
        ", withdrawalPolicy: 'Flexible' }"
    )

new_type = """type Product = {
  name: string
  minAmount: number
  category: string
  image: string
  location: string
  description: string
  roi: number
  maturityDays: number
  withdrawalPolicy: 'Flexible' | 'Locked until maturity'
}"""

new_products = "const products: Product[] = [\n" + ",\n".join(items) + "\n]"

# Match complete blocks, including multiline declarations.
type_pattern = r"type Product\s*=\s*\{.*?^\}"
products_pattern = r"const products:\s*Product\[\]\s*=\s*\[.*?^\]"
grid_pattern = r"function ProductGrid\(\s*\{.*?^\}\s*$"

type_match = re.search(type_pattern, source, re.S | re.M)
products_match = re.search(products_pattern, source, re.S | re.M)
grid_match = re.search(grid_pattern, source, re.S | re.M)

if not type_match or not products_match or not grid_match:
    raise SystemExit(
        "Could not safely match all three code sections. "
        "Your original App.tsx has NOT been changed."
    )

new_grid = """function ProductGrid({
  items,
  onSelect,
}: {
  items: Product[]
  onSelect: (product: Product) => void
}) {
  return (
    <div className="market-grid">
      {items.map((product, index) => (
        <article className="market-card" key={product.name}>
          <div className="asset-image-wrap">
            <img
              className="asset-image"
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
            <span className="asset-index">
              ASSET {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <span className="eyebrow">{product.category}</span>
          <h3>{product.name}</h3>

          <div className="product-amount">
            <span>Minimum investment</span>
            <strong>${product.minAmount.toLocaleString('en-US')}</strong>
          </div>

          <div className="product-meta">
            <span>Projected ROI</span>
            <strong>{product.roi.toFixed(1)}%</strong>
          </div>

          <div className="product-meta">
            <span>Maturity period</span>
            <strong>{product.maturityDays} days</strong>
          </div>

          <p className="asset-location">{product.location}</p>

          <button
            className="outline-button"
            onClick={() => onSelect(product)}
          >
            View details <span>→</span>
          </button>
        </article>
      ))}
    </div>
  )
}"""

# Build the changes in memory first.
source = source[:type_match.start()] + new_type + source[type_match.end():]

products_match = re.search(products_pattern, source, re.S | re.M)
source = source[:products_match.start()] + new_products + source[products_match.end():]

grid_match = re.search(grid_pattern, source, re.S | re.M)
source = source[:grid_match.start()] + new_grid + source[grid_match.end():]

source = source.replace("setActiveTab('Explore')", "setActiveTab('Markets')")

# Save a backup before writing.
backup = Path("src/App.tsx.before-market-fix")
if not backup.exists():
    backup.write_text(path.read_text())

path.write_text(source)

print("Success: updated the asset marketplace.")
print("Listings:", len(data))
print("Backup: src/App.tsx.before-market-fix")
