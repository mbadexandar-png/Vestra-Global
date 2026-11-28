from pathlib import Path
import sys

app = Path("src/App.tsx")
css = Path("src/App.css")

source = app.read_text()
styles = css.read_text()

# 1. Home: show eight featured assets with varied minimum amounts.
old_home = """                  <ProductGrid
                    items={products.slice(0, 4)}
                    onSelect={setSelectedProduct}
                  />"""

new_home = """                  <ProductGrid
                    items={[
                      products[0],
                      products[4],
                      products[7],
                      products[10],
                      products[15],
                      products[19],
                      products[24],
                      products[28],
                    ]}
                    onSelect={setSelectedProduct}
                  />"""

# 2. Replace obsolete category options with real asset categories.
old_categories = """                      <option value="All">All categories</option>
                      <option value="Entry">Entry</option>
                      <option value="Growth">Growth</option>
                      <option value="Premium">Premium</option>"""

new_categories = """                      <option value="All">All categories</option>
                      {Array.from(
                        new Set(products.map((product) => product.category)),
                      ).sort().map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}"""

# 3. Make selecting a navigation item close the sidebar.
old_navigate = """  function navigate(tab: Tab) {
    setActiveTab(tab)
    setSelectedProduct(null)
    setSearch('')
  }"""

new_navigate = """  function navigate(tab: Tab) {
    setActiveTab(tab)
    setSelectedProduct(null)
    setSearch('')
    document.querySelector('.sidebar')?.classList.remove('sidebar-open')
  }"""

# Verify every expected section BEFORE changing any file.
checks = [
    (old_home, "Home featured-assets section"),
    (old_categories, "Market category filters"),
    (old_navigate, "Navigation function"),
]

for old, label in checks:
    count = source.count(old)
    if count != 1:
        print(f"STOP: Expected exactly one {label}; found {count}.")
        print("No changes have been made.")
        sys.exit(1)

# Back up the current files.
app_backup = Path("src/App.tsx.before-targeted-fix")
css_backup = Path("src/App.css.before-targeted-fix")

if app_backup.exists() or css_backup.exists():
    print("STOP: A backup with this name already exists.")
    print("No changes have been made. Keep the existing backup safe.")
    sys.exit(1)

app_backup.write_text(source)
css_backup.write_text(styles)

# Make only the three verified changes.
source = source.replace(old_home, new_home, 1)
source = source.replace(old_categories, new_categories, 1)
source = source.replace(old_navigate, new_navigate, 1)

# 4. Keep the hamburger above the sidebar so it remains clickable.
styles += """

/* Targeted mobile menu fix */
@media (max-width: 700px) {
  .menu-button {
    position: relative;
    z-index: 60;
    flex-shrink: 0;
    touch-action: manipulation;
  }
}
"""

app.write_text(source)
css.write_text(styles)

print("SUCCESS: Targeted changes applied.")
print("Home: 8 featured assets with varied minimum amounts.")
print("Markets: category filters now match actual asset categories.")
print("Navigation: selecting a tab closes the sidebar.")
print("Mobile hamburger: raised above the sidebar.")
print("Other app sections were not intentionally modified.")
print("Backups: src/App.tsx.before-targeted-fix")
print("         src/App.css.before-targeted-fix")
