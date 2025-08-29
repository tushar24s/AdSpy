function SkeletonCard() {
  return (
    <article className="card skeleton">
      <div className="skeleton-line w-60" />
      <div className="skeleton-line w-40" />
      <div className="skeleton-line w-80" />
      <div className="skeleton-line w-50" />
    </article>
  );
}

export default function AdsList({ items, onPrev, onNext, canPrev, canNext, loading, error }) {
  const skeletons = Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={`sk-${i}`} />);
  return (
    <div className="ads-list">
      <div className="controls">
        <button className="btn" onClick={onPrev} disabled={!canPrev || loading} aria-disabled={!canPrev || loading}>Prev</button>
        <button className="btn" onClick={onNext} disabled={!canNext || loading} aria-disabled={!canNext || loading}>Next</button>
      </div>
      {error && <div className="error">{String(error)}</div>}
      <div className="grid">
        {loading ? skeletons : (
          <>
            {items?.length === 0 && !error && (
              <div className="empty">No ads found. Try different keywords or country.</div>
            )}
            {items?.map((ad) => (
              <article key={ad.id} className="card">
                <header className="card-header">
                  <div className="page-name">{ad.page_name || 'Unknown Page'}</div>
                  <div className="ad-time">{new Date(ad.ad_creation_time).toLocaleString()}</div>
                </header>
                <div className="card-body">
                  <div className="funding">{ad.funding_entity ? `Funding: ${ad.funding_entity}` : ''}</div>
                </div>
                <footer className="card-footer">
                  <a className="btn link" href={ad.ad_snapshot_url} target="_blank" rel="noreferrer">View Snapshot</a>
                </footer>
              </article>
            ))}
          </>
        )}
      </div>
    </div>
  );
}


