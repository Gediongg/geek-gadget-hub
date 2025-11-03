import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GameConsole = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-6">Game Consoles</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Reviews and news about gaming consoles and handheld devices.
        </p>
        <div className="grid gap-6">
          {/* Content will be added here */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Coming Soon</h2>
            <p className="text-muted-foreground">Gaming console reviews coming soon.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GameConsole;
