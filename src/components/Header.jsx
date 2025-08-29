import { useEffect, useState } from 'react'

export default function Header() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const saved = localStorage.getItem('adspy_theme') || 'light'
    setTheme(saved)
    document.documentElement.dataset.theme = saved
  }, [])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('adspy_theme', next)
    document.documentElement.dataset.theme = next
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <span className="brand-mark">🕵️‍♂️</span>
          <span className="brand-name">AdSpy</span>
        </div>
        <nav className="nav">
          <a className="nav-link" href="#features">Features</a>
          <a className="nav-link" href="#how">How it works</a>
          <a className="nav-link" href="#ads">Browse</a>
        </nav>
        <button className="btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>
    </header>
  );
}


