import SearchBar from './SearchBar.jsx';

export default function Hero({ onSearch }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">Discover and analyze ads in seconds</h1>
          <p className="hero-subtitle">Search the Facebook Ad Library by keyword, view snapshots, and explore funding details.</p>
          <div className="hero-search"><SearchBar onSearch={onSearch} /></div>
        </div>
        <div className="hero-art">
          <div className="art-orb orb-1" />
          <div className="art-orb orb-2" />
          <div className="art-card">
            <div className="art-title">Ad Trends</div>
            <div className="art-bars">
              <span className="bar bar-1" />
              <span className="bar bar-2" />
              <span className="bar bar-3" />
              <span className="bar bar-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


