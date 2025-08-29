export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Choose Your Provider",
      description: "Select between Facebook Ad Library API (requires access token) or Demo Data for testing. The demo mode lets you explore features without authentication.",
      icon: "🔧"
    },
    {
      number: "2",
      title: "Set Your Parameters",
      description: "Enter your search keyword, select target country, and choose ad type (Political & Issue Ads or All Ads). Configure filters to narrow down results.",
      icon: "⚙️"
    },
    {
      number: "3",
      title: "Analyze Results",
      description: "Browse through ads with detailed information, view snapshots, and use pagination to explore more results. Export insights for your research.",
      icon: "📈"
    }
  ];

  return (
    <section id="how" className="section how-it-works">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
