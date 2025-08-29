export default function Features() {
  const features = [
    {
      icon: "🔍",
      title: "Keyword Search",
      description: "Search Facebook Ad Library by keywords to find relevant ads across different campaigns and advertisers."
    },
    {
      icon: "🌍",
      title: "Multi-Country Support",
      description: "Filter ads by country to analyze regional advertising trends and campaign strategies."
    },
    {
      icon: "📊",
      title: "Ad Analytics",
      description: "View detailed ad information including creation dates, funding entities, and page details."
    },
    {
      icon: "🔗",
      title: "Snapshot Access",
      description: "Direct access to Facebook ad snapshots for complete transparency and verification."
    },
    {
      icon: "⚡",
      title: "Real-time Data",
      description: "Access the latest ad data from Facebook's Ad Library API with real-time updates."
    },
    {
      icon: "🎨",
      title: "Dark Mode",
      description: "Comfortable viewing experience with dark and light theme options for extended research sessions."
    }
  ];

  return (
    <section id="features" className="section features">
      <div className="container">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
