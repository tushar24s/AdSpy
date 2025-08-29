import { useState, useMemo } from 'react'
import './App.css'
import SearchBar from './components/SearchBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Footer from './components/Footer.jsx'
import AdsList from './components/AdsList.jsx'
import { fetchAds, parsePagingCursors } from './services/facebookAdLibrary.js'
import { fetchDemoAds } from './services/demoProvider.js'

function App() {
  const [ads, setAds] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [token, setToken] = useState('')
  const [keyword, setKeyword] = useState('')
  const [currentProvider, setCurrentProvider] = useState('facebook')
  const [after, setAfter] = useState(null)
  const [before, setBefore] = useState(null)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrev, setHasPrev] = useState(false)

  const canNext = useMemo(() => hasNext, [hasNext])
  const canPrev = useMemo(() => hasPrev, [hasPrev])

  async function runSearch({ token: newToken, keyword: newKeyword, country, adType, provider, afterCursor, beforeCursor }) {
    setLoading(true)
    setError(null)
    // Clear current ads to avoid any stacking perception during pagination
    if (afterCursor || beforeCursor) {
      setAds([])
    }
    try {
      const finalToken = newToken ?? token
      const finalKeyword = newKeyword ?? keyword
      const savedCountry = country || localStorage.getItem('adspy_country') || 'US'
      const savedType = adType || localStorage.getItem('adspy_adtype') || 'POLITICAL_AND_ISSUE_ADS'
      const savedProvider = provider || localStorage.getItem('adspy_provider') || 'facebook'
      const pageLimit = savedProvider === 'demo' ? 2 : 12
      const data = savedProvider === 'demo'
        ? await fetchDemoAds({ searchTerms: finalKeyword, limit: pageLimit, after: afterCursor, before: beforeCursor })
        : await fetchAds({
            accessToken: finalToken,
            searchTerms: finalKeyword,
            reachedCountries: [savedCountry],
            adType: savedType,
            limit: pageLimit,
            after: afterCursor,
            before: beforeCursor,
          })
      setToken(finalToken)
      setKeyword(finalKeyword)
      setCurrentProvider(savedProvider)
      setAds(data?.data || [])
      const cursors = parsePagingCursors(data?.paging)
      setAfter(cursors.next)
      setBefore(cursors.prev)
      setHasNext(cursors.hasNext)
      setHasPrev(cursors.hasPrev)
    } catch (err) {
      setError(err?.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  function handleInitialSearch({ token: t, keyword: k, country: c, adType: a, provider: p }) {
    setAfter(null)
    setBefore(null)
    runSearch({ token: t, keyword: k, country: c, adType: a, provider: p })
  }

  function handleNext() {
    if (!canNext) return
    runSearch({ afterCursor: after, provider: currentProvider })
  }

  function handlePrev() {
    if (!canPrev) return
    runSearch({ beforeCursor: before, provider: currentProvider })
  }

  return (
    <div className="app">
      <Header />
      <Hero onSearch={handleInitialSearch} />
      <Features />
      <HowItWorks />
      <section id="ads" className="container section">
        <h2 className="section-title">Results</h2>
        <AdsList
          items={ads}
          onPrev={handlePrev}
          onNext={handleNext}
          canPrev={canPrev}
          canNext={canNext}
          loading={loading}
          error={error}
        />
      </section>
      <Footer />
    </div>
  )
}

export default App
