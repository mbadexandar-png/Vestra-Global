from pathlib import Path
from datetime import datetime
import shutil
import sys

file = Path("src/App.tsx")
source = file.read_text()

old_detail = '''              <div className="detail-amount">
                <span>Displayed minimum amount</span>
                <strong>${selectedProduct.minAmount.toLocaleString('en-US')}</strong>
              </div>'''

new_detail = '''              <div className="detail-amount">
                <span>Minimum investment</span>
                <strong>${selectedProduct.minAmount.toLocaleString('en-US')}</strong>
              </div>

              <div className="detail-amount">
                <span>Maximum investment</span>
                <strong>${selectedProduct.maxAmount.toLocaleString('en-US')}</strong>
              </div>

              <div className="detail-amount">
                <span>Projected ROI</span>
                <strong>{selectedProduct.roi.toFixed(1)}%</strong>
              </div>

              <div className="detail-amount">
                <span>Maturity period</span>
                <strong>{selectedProduct.maturityDays} days</strong>
              </div>

              <section className="notice">
                <strong>Projected return calculator</strong>
                <p>Enter an amount within this asset's investment limits to estimate the return.</p>

                <input
                  aria-label="Investment amount in US dollars"
                  type="number"
                  min={selectedProduct.minAmount}
                  max={selectedProduct.maxAmount}
                  step="any"
                  value={investmentAmount}
                  onChange={(event) => setInvestmentAmount(event.target.value)}
                  placeholder={`$${selectedProduct.minAmount} - $${selectedProduct.maxAmount}`}
                />

                {investmentAmount !== '' &&
                  Number.isFinite(Number(investmentAmount)) &&
                  Number(investmentAmount) >= selectedProduct.minAmount &&
                  Number(investmentAmount) <= selectedProduct.maxAmount && (
                    <>
                      <p>Estimated return: ${(Number(investmentAmount) * selectedProduct.roi / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                      <p>Estimated total at maturity: ${(Number(investmentAmount) * (1 + selectedProduct.roi / 100)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </>
                  )}

                {investmentAmount !== '' &&
                  (!Number.isFinite(Number(investmentAmount)) ||
                   Number(investmentAmount) < selectedProduct.minAmount ||
                   Number(investmentAmount) > selectedProduct.maxAmount) && (
                    <p>Please enter an amount within the displayed investment limits.</p>
                  )}

                <p>Illustrative calculation only; actual returns and terms require verification.</p>
              </section>'''

old_card = '''          <div className="product-amount">
            <span>Minimum investment</span>
            <strong>${product.minAmount.toLocaleString('en-US')}</strong>
          </div>'''

new_card = '''          <div className="product-amount">
            <span>Minimum investment</span>
            <strong>${product.minAmount.toLocaleString('en-US')}</strong>
          </div>

          <div className="product-meta">
            <span>Maximum investment</span>
            <strong>${product.maxAmount.toLocaleString('en-US')}</strong>
          </div>'''

if source.count(old_detail) != 1:
    sys.exit("STOP: Detail section did not match exactly once. No changes made.")

if source.count(old_card) != 1:
    sys.exit("STOP: Market card section did not match exactly once. No changes made.")

if "const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)" not in source:
    sys.exit("STOP: Could not find selectedProduct state. No changes made.")

if "maxAmount: number" not in source:
    sys.exit("STOP: maxAmount field is missing. No changes made.")

if "const [investmentAmount, setInvestmentAmount] = useState('')" in source:
    sys.exit("STOP: Calculator state already exists. No changes made.")

updated = source.replace(
    "const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)",
    "const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)\n  const [investmentAmount, setInvestmentAmount] = useState('')",
    1
)
updated = updated.replace(old_detail, new_detail, 1)
updated = updated.replace(old_card, new_card, 1)

backup = file.with_name(
    f"App.tsx.before-detail-calculator-{datetime.now().strftime('%Y%m%d-%H%M%S')}"
)
shutil.copy2(file, backup)
file.write_text(updated)

print("SUCCESS: Added maximum amounts and ROI calculator.")
print(f"Backup: {backup}")
