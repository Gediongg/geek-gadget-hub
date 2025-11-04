import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Deals = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Deals</h1>
            <p className="mt-2 text-muted-foreground">Curated tech deals — real bargains from the feed.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <a href="/deals.html" className="inline-block px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-accent">
              View original feed
            </a>
          </div>
        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 (large feature) */}
          <article className="col-span-1 sm:col-span-2 lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <a href="https://gizmodo.com/massive-300w-anker-power-bank-powers-3-devices-at-once-drops-to-historic-low-on-amazon-2000680685" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-64 md:h-80 lg:h-96 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/anker-deal.jpg"
                     alt="Massive 300W Anker Power Bank"
                     className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                  Massive 300W Anker Power Bank Powers 3 Devices at Once, Drops to Historic Low on Amazon
                </h2>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-3">
                  Keep your devices charged while you're travelling.
                </p>
                <div className="mt-4 flex items-center text-xs text-muted-foreground uppercase tracking-wider">
                  <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded-md mr-3">Deals</span>
                  <span>Jason Coles</span>
                </div>
              </div>
            </a>
          </article>

          {/* Card 2 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/amazon-hits-google-hard-pixel-buds-pro-2-drop-to-record-low-price-and-challenge-airpods-2000680669" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/buds-deal-1280x939.jpg" alt="Pixel Buds Pro 2 deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">Amazon Hits Google Hard, Pixel Buds Pro 2 Drop to Record Low Price and Challenge AirPods</h3>
                <p className="mt-2 text-sm text-muted-foreground">Record low on Google Pixel Buds Pro 2 — a strong AirPods challenger.</p>
              </div>
            </a>
          </article>

          {/* Card 3 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/amazon-dumps-this-1500w-power-station-for-nearly-free-perfect-if-you-fear-winter-power-outages-2000680626" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/10/jackery-explorer-bonus-1280x853.jpg" alt="1500W Power Station deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">Amazon Dumps This 1500W Power Station for Nearly Free</h3>
                <p className="mt-2 text-sm text-muted-foreground">Perfect if you fear winter power outages.</p>
              </div>
            </a>
          </article>

          {/* Card 4 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/official-magnetic-charger-for-iphone-is-40-off-now-cheaper-than-most-budget-wired-chargers-2000680613" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/07/anker-621-magnetic-charger-1280x853.jpg" alt="Magnetic Charger deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">Official Magnetic Charger for iPhone Is 40% Off</h3>
                <p className="mt-2 text-sm text-muted-foreground">Now cheaper than most budget wired chargers.</p>
              </div>
            </a>
          </article>

          {/* Card 5 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/ditch-your-old-windows-laptop-the-2025-macbook-air-is-now-cheaper-than-most-mid-range-laptops-2000680611" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/04/Apple2025MacBookAirM4-1280x853.jpg" alt="2025 MacBook Air deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">Ditch Your Old Windows Laptop — 2025 MacBook Air Is Now Cheaper</h3>
                <p className="mt-2 text-sm text-muted-foreground">Cheaper than most mid-range laptops right now.</p>
              </div>
            </a>
          </article>

          {/* Card 6 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/samsung-nukes-the-990-evo-plus-4tb-price-this-monster-is-cheaper-than-most-2tb-drives-2000680571" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/samsung-ssd-4tb-1280x853.jpg" alt="Samsung 990 EVO Plus 4TB deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">Samsung Nukes the 990 EVO Plus 4TB Price</h3>
                <p className="mt-2 text-sm text-muted-foreground">This monster drive is now cheaper than many 2TB options.</p>
              </div>
            </a>
          </article>

          {/* Card 7 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/hps-beastly-laptop-with-2tb-ssd-drops-71-off-amazon-dumping-this-power-monster-for-peanuts-2000680599" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/touch-hp-laptop-1280x853.jpg" alt="HP laptop deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">HP's Beastly Laptop With 2TB SSD Drops 71% Off</h3>
                <p className="mt-2 text-sm text-muted-foreground">Amazon dumping this power monster for peanuts.</p>
              </div>
            </a>
          </article>

          {/* Card 8 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/fitbit-versa-4-hits-all-time-low-amazon-just-sold-8k-units-since-massive-price-drop-2000680591" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/10/Fitbit-Versa-4-Fitness-Smartwatch-1280x852.jpg" alt="Fitbit Versa 4 deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">Fitbit Versa 4 Hits All-Time Low</h3>
                <p className="mt-2 text-sm text-muted-foreground">Amazon sold thousands after this massive price drop.</p>
              </div>
            </a>
          </article>

          {/* Card 9 */}
          <article className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <a href="https://gizmodo.com/this-24h-bluetooth-speaker-is-practically-free-as-amazon-slashes-stock-by-44-until-gone-2000680583" target="_blank" rel="noopener noreferrer" className="block">
              <div className="h-48 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/anker-soundcore-upgrade-1280x853.jpg" alt="Anker Soundcore speaker deal" className="w-full h-full object-cover" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-lg font-semibold text-foreground">This 24h Bluetooth Speaker Is Practically Free</h3>
                <p className="mt-2 text-sm text-muted-foreground">Amazon slashes stock by 44% until gone.</p>
              </div>
            </a>
          </article>
        </div>

        {/* Footer actions */}
        <div className="mt-10 text-center">
          <a href="https://gizmodo.com/deals/page/2" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-full bg-accent text-sm font-semibold text-foreground hover:bg-accent/80 transition">
            Show more deals
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Deals;
