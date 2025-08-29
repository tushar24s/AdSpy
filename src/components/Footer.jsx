export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">© {new Date().getFullYear()} AdSpy</div>
        <div className="footer-right">
          <a className="footer-link" href="https://developers.facebook.com/docs/graph-api/reference/ads-archive" target="_blank" rel="noreferrer">Facebook Ad Library API</a>
        </div>
      </div>
    </footer>
  );
}


