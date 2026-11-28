import { useState } from 'react'
import './App.css'

type Tab = 'Home' | 'Explore' | 'Plans' | 'Portfolio' | 'Account'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Home')
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation: Tab[] = [
    'Home',
    'Explore',
    'Plans',
    'Portfolio',
    'Account',
  ]

  return (
    <main className="vestra-app">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-symbol">V</div>
          <div>
            <h1>VESTRA</h1>
            <span>GLOBAL</span>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="side-navigation">
          {navigation.map((item) => (
            <button
              key={item}
              className={`nav-item ${activeTab === item ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item)
                setMenuOpen(false)
              }}
            >
              <span className="nav-icon">
                {item === 'Home' && '⌂'}
                {item === 'Explore' && '◈'}
                {item === 'Plans' && '▤'}
                {item === 'Portfolio' && '▥'}
                {item === 'Account' && '◉'}
              </span>
              {item}
              {activeTab === item && <span className="active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="support-icon">?</div>
          <div>
            <strong>Need assistance?</strong>
            <span>We're here to help.</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{activeTab}</strong>
          </div>

          <button className="profile-button" aria-label="Profile">
            <span className="profile-avatar">V</span>
            <span className="profile-name">My Account</span>
            <span className="profile-chevron">⌄</span>
          </button>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">
                <span className="status-dot" />
                YOUR FINANCIAL WORKSPACE
              </p>
              <h2>
                Welcome to <span>Vestra.</span>
              </h2>
              <p className="welcome-description">
                Your financial journey starts with clarity.
                Explore your workspace and discover what's possible.
              </p>
            </div>

            <div className="date-badge">
              <span className="date-icon">◷</span>
              Secure workspace
            </div>
          </section>

          <section className="notice-banner">
            <div className="notice-icon">i</div>
            <div>
              <strong>Your workspace is ready</strong>
              <p>
                Your account summary will appear here when your account
                is connected and verified.
              </p>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h3>Your portfolio at a glance</h3>
            </div>
            <span className="live-badge">
              <span /> Awaiting account data
            </span>
          </section>

          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-top">
                <span>Available balance</span>
                <span className="stat-icon">◈</span>
              </div>
              <h4>—</h4>
              <p>Connect your account to view your balance</p>
              <div className="stat-line">
                <span />
              </div>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Total participation</span>
                <span className="stat-icon">▥</span>
              </div>
              <h4>—</h4>
              <p>Your participation summary will appear here</p>
              <div className="stat-line">
                <span />
              </div>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Active plans</span>
                <span className="stat-icon">▤</span>
              </div>
              <h4>—</h4>
              <p>Your active plans will appear here</p>
              <div className="stat-line">
                <span />
              </div>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Pending transactions</span>
                <span className="stat-icon">◷</span>
              </div>
              <h4>—</h4>
              <p>Transaction status will appear here</p>
              <div className="stat-line">
                <span />
              </div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel featured-panel">
              <div className="panel-top">
                <div>
                  <p className="eyebrow">DISCOVER VESTRA</p>
                  <h3>Explore your next opportunity.</h3>
                </div>
                <div className="featured-symbol">V</div>
              </div>

              <p className="panel-description">
                Explore available products, review their terms,
                and learn how each option works before making a decision.
              </p>

              <div className="feature-points">
                <div><span>✓</span> Clear product information</div>
                <div><span>✓</span> Transparent terms and durations</div>
                <div><span>✓</span> Account-based activity tracking</div>
              </div>

              <button
                className="primary-button"
                onClick={() => setActiveTab('Explore')}
              >
                Explore products <span>↗</span>
              </button>
            </article>

            <article className="panel activity-panel">
              <div className="panel-top">
                <div>
                  <p className="eyebrow">ACCOUNT ACTIVITY</p>
                  <h3>Recent activity</h3>
                </div>
                <span className="activity-icon">↗</span>
              </div>

              <div className="empty-state">
                <div className="empty-state-icon">⌁</div>
                <strong>No activity yet</strong>
                <p>
                  Verified transactions and account events
                  will appear here.
                </p>
              </div>
            </article>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 Vestra Global</span>
            <div>
              <span>Privacy</span>
              <span>Security</span>
              <span>Support</span>
            </div>
          </footer>
        </div>
      </section>

      <nav className="mobile-navigation">
        {navigation.map((item) => (
          <button
            key={item}
            className={activeTab === item ? 'mobile-active' : ''}
            onClick={() => setActiveTab(item)}
          >
            <span>
              {item === 'Home' && '⌂'}
              {item === 'Explore' && '◈'}
              {item === 'Plans' && '▤'}
              {item === 'Portfolio' && '▥'}
              {item === 'Account' && '◉'}
            </span>
            <small>{item}</small>
          </button>
        ))}
      </nav>
    </main>
  )
}

export default App