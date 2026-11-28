import { useMemo, useState } from 'react'
import './App.css'

type Tab = 'Home' | 'Markets' | 'My Investments' | 'Wallet' | 'Account'

type Product = {
  name: string
  minAmount: number
  maxAmount: number
  category: string
  image: string
  location: string
  description: string
  roi: number
  maturityDays: number
  withdrawalPolicy: 'Flexible' | 'Locked until maturity'
}

const products: Product[] = [
  { name: "Residential Property Fund", minAmount: 10, maxAmount: 23, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.0, maturityDays: 7, withdrawalPolicy: 'Flexible' },
  { name: "Agricultural Produce", minAmount: 25, maxAmount: 37, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.8, maturityDays: 9, withdrawalPolicy: 'Flexible' },
  { name: "Motorcycle Fleet", minAmount: 40, maxAmount: 57, category: "Transport", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.2, maturityDays: 11, withdrawalPolicy: 'Flexible' },
  { name: "Solar Energy Project", minAmount: 60, maxAmount: 70, category: "Energy", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 1.8, maturityDays: 14, withdrawalPolicy: 'Flexible' },
  { name: "Commercial Property", minAmount: 75, maxAmount: 90, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.4, maturityDays: 16, withdrawalPolicy: 'Flexible' },
  { name: "Poultry Farming", minAmount: 100, maxAmount: 140, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 3.0, maturityDays: 18, withdrawalPolicy: 'Flexible' },
  { name: "Delivery Fleet", minAmount: 150, maxAmount: 190, category: "Logistics", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.5, maturityDays: 21, withdrawalPolicy: 'Flexible' },
  { name: "Crop Production", minAmount: 200, maxAmount: 280, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 3.2, maturityDays: 10, withdrawalPolicy: 'Flexible' },
  { name: "Land Development", minAmount: 300, maxAmount: 450, category: "Land", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.0, maturityDays: 12, withdrawalPolicy: 'Flexible' },
  { name: "Renewable Energy", minAmount: 500, maxAmount: 650, category: "Energy", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.1, maturityDays: 15, withdrawalPolicy: 'Flexible' },
  { name: "Warehousing", minAmount: 700, maxAmount: 950, category: "Logistics", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.6, maturityDays: 17, withdrawalPolicy: 'Flexible' },
  { name: "Fish Farming", minAmount: 1000, maxAmount: 1400, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 3.4, maturityDays: 20, withdrawalPolicy: 'Flexible' },
  { name: "Rental Property", minAmount: 1500, maxAmount: 2000, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.3, maturityDays: 22, withdrawalPolicy: 'Flexible' },
  { name: "Agricultural Equipment", minAmount: 2500, maxAmount: 3000, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.7, maturityDays: 25, withdrawalPolicy: 'Flexible' },
  { name: "Commercial Transport", minAmount: 3500, maxAmount: 4500, category: "Transport", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.5, maturityDays: 28, withdrawalPolicy: 'Flexible' },
  { name: "Property Development", minAmount: 5000, maxAmount: 6500, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.8, maturityDays: 30, withdrawalPolicy: 'Flexible' },
  { name: "Farm Expansion", minAmount: 7000, maxAmount: 8500, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 3.1, maturityDays: 14, withdrawalPolicy: 'Flexible' },
  { name: "Solar Infrastructure", minAmount: 9000, maxAmount: 11000, category: "Energy", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.2, maturityDays: 21, withdrawalPolicy: 'Flexible' },
  { name: "Logistics Infrastructure", minAmount: 12000, maxAmount: 14500, category: "Logistics", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.5, maturityDays: 7, withdrawalPolicy: 'Flexible' },
  { name: "Commercial Land", minAmount: 15000, maxAmount: 18000, category: "Land", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.1, maturityDays: 18, withdrawalPolicy: 'Flexible' },
  { name: "Residential Development", minAmount: 20000, maxAmount: 24000, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.6, maturityDays: 24, withdrawalPolicy: 'Flexible' },
  { name: "Agricultural Estate", minAmount: 25000, maxAmount: 29000, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 3.0, maturityDays: 12, withdrawalPolicy: 'Flexible' },
  { name: "Commercial Property Development", minAmount: 30000, maxAmount: 36000, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.4, maturityDays: 27, withdrawalPolicy: 'Flexible' },
  { name: "Transport Infrastructure", minAmount: 40000, maxAmount: 47000, category: "Transport", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.7, maturityDays: 16, withdrawalPolicy: 'Flexible' },
  { name: "Renewable Infrastructure", minAmount: 50000, maxAmount: 58000, category: "Energy", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.3, maturityDays: 23, withdrawalPolicy: 'Flexible' },
  { name: "Industrial Property", minAmount: 60000, maxAmount: 70000, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.5, maturityDays: 29, withdrawalPolicy: 'Flexible' },
  { name: "Large-Scale Agriculture", minAmount: 75000, maxAmount: 85000, category: "Agriculture", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 3.2, maturityDays: 19, withdrawalPolicy: 'Flexible' },
  { name: "Commercial Property Portfolio", minAmount: 90000, maxAmount: 110000, category: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.4, maturityDays: 26, withdrawalPolicy: 'Flexible' },
  { name: "Industrial Infrastructure", minAmount: 125000, maxAmount: 145000, category: "Infrastructure", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.2, maturityDays: 11, withdrawalPolicy: 'Flexible' },
  { name: "Diversified Asset Portfolio", minAmount: 150000, maxAmount: 200000, category: "Multi-asset", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800", location: 'Location to be confirmed', description: "Investment opportunity information, ownership, risks, fees and contractual terms must be confirmed before this listing is offered.", roi: 2.0, maturityDays: 30, withdrawalPolicy: 'Flexible' }
]


function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Home')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('original')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [investmentAmount, setInvestmentAmount] = useState('')

  const filteredProducts = useMemo(() => {
    let list = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    )

    if (category !== 'All') {
      list = list.filter((product) => product.category === category)
    }

    if (sort === 'low') {
      list = [...list].sort((a, b) => a.minAmount - b.minAmount)
    }

    if (sort === 'high') {
      list = [...list].sort((a, b) => b.minAmount - a.minAmount)
    }

    return list
  }, [search, category, sort])

  function navigate(tab: Tab) {
    setActiveTab(tab)
    setSelectedProduct(null)
    setSearch('')
    document.querySelector('.sidebar')?.classList.remove('sidebar-open')
  }

  function openExplore() {
    setActiveTab('Markets')
    setSelectedProduct(null)
  }

  return (
    <main className="vestra-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-symbol">V</div>
          <div>
            <h1>VESTRA</h1>
            <span>GLOBAL</span>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="side-navigation">
          {(['Home', 'Markets', 'My Investments', 'Wallet', 'Account'] as Tab[]).map(
            (tab) => (
              <button
                key={tab}
                className={`nav-item ${activeTab === tab ? 'active' : ''}`}
                onClick={() => navigate(tab)}
              >
                <span>
                  {tab === 'Home' && '⌂'}
                  {tab === 'Markets' && '⌕'}
                  {tab === 'My Investments' && '▤'}
                  {tab === 'Wallet' && '▥'}
                  {tab === 'Account' && '♙'}
                </span>
                {tab}
              </button>
            ),
          )}
        </nav>

        <div className="sidebar-note">
          <span className="status-dot" />
          <p>Frontend preview</p>
          <small>Financial services are not connected.</small>
        </div>
      </aside>

      <section
        className="main-area"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('.menu-button')) return
          document.querySelector('.sidebar')?.classList.remove('sidebar-open')
        }}
      >
        <header className="topbar">
          <button
            className="menu-button"
            aria-label="Open navigation menu"
            onClick={() => {
              const sidebar = document.querySelector('.sidebar')
              sidebar?.classList.toggle('sidebar-open')
            }}
          >
            ☰
          </button>
          <div className="breadcrumb">
            <span className="eyebrow">VESTRA GLOBAL</span>
            <h2>{selectedProduct ? selectedProduct.name : activeTab}</h2>
          </div>
          <div className="preview-badge">PREVIEW MODE</div>
        </header>

        <div className="content-area">
          {selectedProduct ? (
            <section className="detail-panel">
              <button
                className="back-button"
                onClick={() => setSelectedProduct(null)}
              >
                ← Back to products
              </button>
              <span className="eyebrow">{selectedProduct.category} PLAN</span>
              <h1>{selectedProduct.name}</h1>
              <p>
                Explore the {selectedProduct.name} product information.
                Official terms and financial details must be supplied by the
                Vestra backend before this product can be activated.
              </p>
              <div className="detail-amount">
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
              </section>
              <div className="notice">
                <strong>Not available for activation</strong>
                <p>
                  This is a frontend preview. Returns, duration, eligibility,
                  and transaction details have not been verified by a backend.
                </p>
              </div>
            </section>
          ) : (
            <>
              {activeTab === 'Home' && (
                <div className="page-section">
                  <section className="welcome-panel">
                    <div>
                      <span className="eyebrow">YOUR FINANCIAL SPACE</span>
                      <h1>Welcome to <span>Vestra.</span></h1>
                      <p>
                        A clearer view of your financial journey starts here.
                        Browse available investment assets and learn how the
                        platform is organised.
                      </p>
                      <button className="primary-button" onClick={openExplore}>
                        Browse markets <span>→</span>
                      </button>
                    </div>
                    <div className="welcome-emblem">V</div>
                  </section>

                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">OVERVIEW</span>
                      <h2>Workspace overview</h2>
                    </div>
                  </div>

                  <div className="overview-grid">
                    <article className="overview-card">
                      <span>Available balance</span>
                      <strong>—</strong>
                      <small>Connect backend to view balance</small>
                    </article>
                    <article className="overview-card">
                      <span>Active participations</span>
                      <strong>—</strong>
                      <small>Account data unavailable</small>
                    </article>
                    <article className="overview-card">
                      <span>Total earnings</span>
                      <strong>—</strong>
                      <small>No financial data connected</small>
                    </article>
                  </div>

                  <div className="notice">
                    <strong>Preview environment</strong>
                    <p>
                      No real account, investment, balance, profit, deposit, or
                      withdrawal data is connected. Nothing can be activated
                      or transacted in this preview.
                    </p>
                  </div>

                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">DISCOVER</span>
                      <h2>Browse the catalogue</h2>
                    </div>
                    <button className="text-button" onClick={openExplore}>
                      View all →
                    </button>
                  </div>

                  <ProductGrid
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
                  />
                </div>
              )}

              {activeTab === 'Markets' && (
                <div className="page-section">
                  <div className="page-intro">
                    <span className="eyebrow">PRODUCT DISCOVERY</span>
                    <h1>Browse markets</h1>
                    <p>
                      Search the catalogue and compare the displayed minimum
                      amounts. Product terms are awaiting backend verification.
                    </p>
                  </div>

                  <div className="market-tools">
                    <input
                      aria-label="Search products"
                      placeholder="Search products..."
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                    />
                    <select
                      aria-label="Filter by category"
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                    >
                      <option value="All">All categories</option>
                      {Array.from(
                        new Set(products.map((product) => product.category)),
                      ).sort().map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                    <select
                      aria-label="Sort products"
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                    >
                      <option value="original">Official order</option>
                      <option value="low">Lowest amount</option>
                      <option value="high">Highest amount</option>
                    </select>
                  </div>

                  <p className="results-count">
                    {filteredProducts.length} products displayed
                  </p>

                  {filteredProducts.length ? (
                    <ProductGrid
                      items={filteredProducts}
                      onSelect={setSelectedProduct}
                    />
                  ) : (
                    <div className="empty-state">
                      <h3>No matching products</h3>
                      <p>Try another search or category.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'My Investments' && (
                <div className="page-section">
                  <div className="page-intro">
                    <span className="eyebrow">YOUR INVESTMENTS</span>
                    <h1>My Investments</h1>
                    <p>
                      Track your active investments, expected returns,
                      maturity dates and asset expiration dates.
                    </p>
                  </div>

                  <div className="overview-grid">
                    <article className="overview-card">
                      <span>Active investments</span>
                      <strong>—</strong>
                      <small>Awaiting verified account data</small>
                    </article>
                    <article className="overview-card">
                      <span>Total invested</span>
                      <strong>—</strong>
                      <small>Connected investment records required</small>
                    </article>
                    <article className="overview-card">
                      <span>Expected returns</span>
                      <strong>—</strong>
                      <small>Based on verified investment terms</small>
                    </article>
                    <article className="overview-card">
                      <span>Realized returns</span>
                      <strong>—</strong>
                      <small>Confirmed settlements only</small>
                    </article>
                  </div>

                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">INVESTMENT RECORDS</span>
                      <h2>Active investments</h2>
                    </div>
                  </div>

                  <div className="plans-table-wrap">
                    <table className="plans-table">
                      <thead>
                        <tr>
                          <th>Investment asset</th>
                          <th>Amount invested</th>
                          <th>Expected ROI</th>
                          <th>Investment expiration</th>
                          <th>Asset expiration</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan={6}>
                            No active investment records are connected yet.
                            Your actual investments will appear here when
                            the account backend is implemented.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="notice">
                    <strong>About investment returns</strong>
                    <p>
                      Expected ROI is not guaranteed profit. Actual returns,
                      maturity dates and asset expiration dates must come
                      from the verified terms of each investment.
                    </p>
                  </div>

                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">PAST ACTIVITY</span>
                      <h2>Investment history</h2>
                    </div>
                  </div>

                  <div className="empty-state">
                    <div className="empty-icon">◷</div>
                    <h3>No investment history yet</h3>
                    <p>
                      Completed, matured and settled investments will
                      appear here when transaction records are connected.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'Wallet' && (
                <div className="page-section">
                  <div className="page-intro">
                    <span className="eyebrow">YOUR FINANCES</span>
                    <h1>Wallet</h1>
                    <p>
                      View your available balance, funding activity
                      and transaction history.
                    </p>
                  </div>

                  <div className="overview-grid">
                    <article className="overview-card">
                      <span>Available balance</span>
                      <strong>—</strong>
                      <small>Requires verified wallet data</small>
                    </article>
                    <article className="overview-card">
                      <span>Funds invested</span>
                      <strong>—</strong>
                      <small>Requires investment records</small>
                    </article>
                  </div>

                  <div className="notice">
                    <strong>Wallet services are in preview mode</strong>
                    <p>
                      Deposits, withdrawals and transfers are not enabled.
                      No financial transactions can be performed yet.
                    </p>
                  </div>

                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">ACCOUNT ACTIVITY</span>
                      <h2>Recent transactions</h2>
                    </div>
                  </div>

                  <div className="empty-state">
                    <div className="empty-icon">↔</div>
                    <h3>No transactions to display</h3>
                    <p>
                      Deposits, withdrawals and settlements will appear
                      here once the transaction service is connected.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'Account' && (
                <div className="page-section">
                  <div className="page-intro">
                    <span className="eyebrow">PERSONAL SPACE</span>
                    <h1>Account</h1>
                    <p>
                      Profile information and security settings will be loaded
                      from your authenticated account.
                    </p>
                  </div>
                  <div className="account-panel">
                    <div className="account-avatar">V</div>
                    <div>
                      <h3>Account not connected</h3>
                      <p>
                        Sign-in, profile details, Vestra ID, and security
                        features require the backend service.
                      </p>
                    </div>
                  </div>
                  <div className="notice">
                    <strong>Secure account access</strong>
                    <p>
                      No demo login or fake account identity is being created.
                      Authentication will be connected through the official API.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <footer className="site-footer">
          <span>VESTRA GLOBAL</span>
          <span>Frontend preview · No transactions enabled</span>
        </footer>
      </section>

      <nav className="mobile-navigation">
        {(['Home', 'Markets', 'My Investments', 'Wallet', 'Account'] as Tab[]).map(
          (tab) => (
            <button
              key={tab}
              className={activeTab === tab ? 'mobile-active' : ''}
              onClick={() => navigate(tab)}
            >
              <span>
                {tab === 'Home' && '⌂'}
                {tab === 'Markets' && '⌕'}
                {tab === 'My Investments' && '▤'}
                {tab === 'Wallet' && '▥'}
                {tab === 'Account' && '♙'}
              </span>
              <small>{tab}</small>
            </button>
          ),
        )}
      </nav>


    </main>
  )
}

function ProductGrid({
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
            <span>Maximum investment</span>
            <strong>${product.maxAmount.toLocaleString('en-US')}</strong>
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
}
export default App
