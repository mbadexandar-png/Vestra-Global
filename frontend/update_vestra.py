from pathlib import Path
import re

p = Path("src/App.tsx")
s = p.read_text()

products = [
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

def q(v):
    return "'" + str(v).replace("\\", "\\\\").replace("'", "\\'") + "'"

items = []
for name, amount, category, roi, days in products:
    image = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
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

    items.append(
        "  { name: %s, minAmount: %d, category: %s, image: %s, "
        "location: 'Location to be confirmed', description: %s, roi: %.1f, "
        "maturityDays: %d, withdrawalPolicy: 'Flexible' }" % (
            q(name), amount, q(category), q(image),
            q("Asset details and investment terms must be verified before publication."),
            roi, days
        )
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

tm = re.search(r"type Product = \{.*?\n\}", s, re.S)
pm = re.search(r"const products: Product\[\] = \[.*?\n\]", s, re.S)

if not tm or not pm:
    raise SystemExit("Could not safely locate Product or products. Original file unchanged.")

s = s[:tm.start()] + new_type + s[tm.end():]
pm = re.search(r"const products: Product\[\] = \[.*?\n\]", s, re.S)
s = s[:pm.start()] + new_products + s[pm.end():]
s = s.replace("setActiveTab('Explore')", "setActiveTab('Markets')")

grid = r"""function ProductGrid({items,onSelect}: {items: Product[]; onSelect:(product:Product)=>void}) {
  return (
    <div className="market-grid">
      {items.map((product,index)=>(
        <article className="market-card" key={product.name}>
          <div className="asset-image-wrap">
            <img className="asset-image" src={product.image} alt={product.name} loading="lazy" />
            <span className="asset-index">ASSET {String(index+1).padStart(2,'0')}</span>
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
          <button className="outline-button" onClick={()=>onSelect(product)}>View asset →</button>
        </article>
      ))}
    </div>
  )
}"""

gm = re.search(r"function ProductGrid\(\s*\{items,onSelect\}.*?\n\}", s, re.S)
if not gm:
    raise SystemExit("Could not safely locate ProductGrid. Original file unchanged.")

s = s[:gm.start()] + grid + s[gm.end():]
p.write_text(s)

print("Updated src/App.tsx with 30 asset listings.")
