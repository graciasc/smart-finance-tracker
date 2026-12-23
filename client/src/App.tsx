import { useEffect, useState } from 'react'

const budgets = [
  { name: 'Housing', spent: 1450, limit: 1800 },
  { name: 'Groceries', spent: 420, limit: 600 },
  { name: 'Transport', spent: 180, limit: 300 },
]

const transactions = [
  { description: 'Monthly paycheck', category: 'Income', amount: '+$3,800.00', positive: true },
  { description: 'Apartment rent', category: 'Housing', amount: '-$1,450.00', positive: false },
  { description: 'Weekly groceries', category: 'Groceries', amount: '-$96.40', positive: false },
  { description: 'Fuel & transit', category: 'Transport', amount: '-$48.25', positive: false },
]

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <div className="navbar bg-base-100 shadow-sm px-4 sm:px-8">
        <div className="flex-1">
          <a href="#summary" className="btn btn-ghost text-xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-content">$</span>
            Smart Finance
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a href="#summary" className="btn btn-ghost btn-sm hidden sm:inline-flex">Summary</a>
          <a href="#activity" className="btn btn-ghost btn-sm hidden sm:inline-flex">Activity</a>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-label="Toggle color theme"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-8">
        <section className="hero rounded-box bg-base-100 shadow-sm">
          <div className="hero-content flex-col items-start justify-between gap-6 py-10 text-left lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-3">
              <span className="badge badge-primary badge-soft">daisyUI proof of concept</span>
              <h1 className="text-3xl font-bold sm:text-4xl">Your finances at a glance</h1>
              <p className="text-base-content/70">
                Track balances, monthly spending, and budgets in one simple dashboard. This page uses sample data to preview the client UI direction.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#summary" className="btn btn-primary">View summary</a>
              <a href="#activity" className="btn btn-outline">Recent activity</a>
            </div>
          </div>
        </section>

        <section id="summary" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Overview</h2>
            <span className="badge badge-outline">Sample data</span>
          </div>

          <div className="stats stats-vertical w-full bg-base-100 shadow-sm sm:stats-horizontal">
            <div className="stat">
              <div className="stat-title">Total balance</div>
              <div className="stat-value text-primary">$8,420</div>
              <div className="stat-desc">Across sample accounts</div>
            </div>
            <div className="stat">
              <div className="stat-title">Monthly income</div>
              <div className="stat-value text-success">$3,800</div>
              <div className="stat-desc">Current month</div>
            </div>
            <div className="stat">
              <div className="stat-title">Monthly expenses</div>
              <div className="stat-value">$2,050</div>
              <div className="stat-desc">54% of income</div>
            </div>
            <div className="stat">
              <div className="stat-title">Budgets on track</div>
              <div className="stat-value">3 / 3</div>
              <div className="stat-desc">Within monthly limits</div>
            </div>
          </div>
        </section>

        <div id="activity" className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <section className="card min-w-0 bg-base-100 shadow-sm lg:col-span-2">
            <div className="card-body space-y-5">
              <h2 className="card-title">Budget progress</h2>
              {budgets.map((budget) => {
                const percent = Math.round((budget.spent / budget.limit) * 100)
                return (
                  <div key={budget.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{budget.name}</span>
                      <span className="text-base-content/70">${budget.spent} / ${budget.limit}</span>
                    </div>
                    <progress
                      className="progress progress-primary w-full"
                      value={percent}
                      max={100}
                      aria-label={`${budget.name} budget usage`}
                    />
                  </div>
                )
              })}
            </div>
          </section>

          <section className="card min-w-0 bg-base-100 shadow-sm lg:col-span-3">
            <div className="card-body">
              <h2 className="card-title mb-2">Recent transactions</h2>
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>Description</th>
                      <th>Category</th>
                      <th className="text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.description}>
                        <td className="font-medium">{tx.description}</td>
                        <td><span className="badge badge-ghost">{tx.category}</span></td>
                        <td className={`text-right font-semibold ${tx.positive ? 'text-success' : ''}`}>{tx.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer footer-center bg-base-100 p-4 text-sm text-base-content/60">
        <p>Smart Finance Tracker · daisyUI POC with sample values only</p>
      </footer>
    </div>
  )
}

export default App
