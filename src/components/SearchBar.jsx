import { useState, useEffect } from 'react';

const COUNTRIES = [
  { code: 'US', label: 'United States' },
  { code: 'IN', label: 'India' },
  { code: 'GB', label: 'United Kingdom' },
  { code: 'CA', label: 'Canada' },
  { code: 'AU', label: 'Australia' },
  { code: 'DE', label: 'Germany' },
];

const AD_TYPES = [
  { value: 'POLITICAL_AND_ISSUE_ADS', label: 'Political & Issue Ads' },
  { value: 'ALL_ADS', label: 'All Ads' },
];

const PROVIDERS = [
  { value: 'facebook', label: 'Facebook Ad Library' },
  { value: 'demo', label: 'Demo Data' },
];

export default function SearchBar({ onSearch }) {
  const [token, setToken] = useState('');
  const [keyword, setKeyword] = useState('');
  const [country, setCountry] = useState('US');
  const [adType, setAdType] = useState('POLITICAL_AND_ISSUE_ADS');
  const [provider, setProvider] = useState('facebook');

  useEffect(() => {
    const saved = localStorage.getItem('adspy_token');
    if (saved) setToken(saved);
    const savedCountry = localStorage.getItem('adspy_country');
    if (savedCountry) setCountry(savedCountry);
    const savedType = localStorage.getItem('adspy_adtype');
    if (savedType) setAdType(savedType);
    const savedProvider = localStorage.getItem('adspy_provider');
    if (savedProvider) setProvider(savedProvider);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (token) localStorage.setItem('adspy_token', token);
    localStorage.setItem('adspy_country', country);
    localStorage.setItem('adspy_adtype', adType);
    localStorage.setItem('adspy_provider', provider);
    onSearch({ token, keyword, country, adType, provider });
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <select className="input select" value={provider} onChange={(e) => setProvider(e.target.value)}>
        {PROVIDERS.map((p) => (
          <option key={p.value} value={p.value}>{p.label}</option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Facebook access token"
        value={provider === 'demo' ? '' : token}
        onChange={(e) => setToken(e.target.value)}
        disabled={provider === 'demo'}
        className="input token"
      />
      <input
        type="text"
        placeholder="Search keyword (e.g., shoes)"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="input keyword"
      />
      <select className="input select" value={country} onChange={(e) => setCountry(e.target.value)}>
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>
      <select className="input select" value={adType} onChange={(e) => setAdType(e.target.value)}>
        {AD_TYPES.map((t) => (
          <option key={t.value} value={t.value}>{t.label}</option>
        ))}
      </select>
      <button type="submit" className="btn">
        Search
      </button>
    </form>
  );
}


