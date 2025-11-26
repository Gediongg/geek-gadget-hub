const HeroSection = () => {
  const trendingCards = [
    {
      icon: "📱",
      title: "Apple Black Friday Deals",
      description: "iPads from $279, record-low AirPods prices, and strong iPhone 14 seasonal offers."
    },
    {
      icon: "🎮",
      title: "PlayStation & Switch 2",
      description: "Huge PS5 discounts, PS Plus deals, and early Switch 2 Black Friday bundles."
    },
    {
      icon: "⚡",
      title: "NVIDIA AI Boom",
      description: "NVIDIA hits record revenues as global demand for AI chips skyrockets."
    },
    {
      icon: "📡",
      title: "GVTC Outage Alerts",
      description: "Customers report ongoing service disruptions as network demand spikes."
    }
  ];

  return (
    <section className="py-[90px] px-5 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <div className="max-w-[1250px] mx-auto">
        <h1 className="text-[52px] font-extrabold leading-[1.15] mb-6 tracking-[-0.5px] text-foreground">
          🔥 Black Friday 2025 Tech Trends — What Everyone Is Talking About
        </h1>
        <p className="text-[20px] opacity-90 leading-[1.65] max-w-[900px] mx-auto text-foreground">
          Apple discounts, PlayStation game deals, NVIDIA's record-breaking AI surge,<br className="hidden md:block" />
          and the rise of Switch 2 bundles — here's what's dominating tech this Black Friday.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <a 
            href="#deals" 
            className="px-[34px] py-4 rounded-[10px] font-semibold inline-block text-[17px] bg-[#e63946] text-white hover:brightness-110 transition"
          >
            🔍 View Top Deals
          </a>
          <a 
            href="#trending" 
            className="px-[34px] py-4 rounded-[10px] font-semibold inline-block text-[17px] bg-card border border-foreground text-foreground hover:bg-muted transition"
          >
            📈 Explore Trends
          </a>
        </div>

        <div id="trending" className="mt-[70px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] text-left">
          {trendingCards.map((card, index) => (
            <div key={index} className="bg-card p-[30px] rounded-[14px] border border-border">
              <h3 className="mb-3 text-[24px] font-semibold text-foreground">
                {card.icon} {card.title}
              </h3>
              <p className="text-[17px] opacity-85 leading-[1.6] text-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;