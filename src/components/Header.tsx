import { Search } from "lucide-react";

const Header = () => {
  const navigationItems = [
    "Laptops", 
    "Phones", 
    "Tablets", 
    "Cameras", 
    "Wearables"
  ];

  return (
    <header className="bg-white border-b border-border px-4 lg:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            GEEK GADGET
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Search Icon */}
        <div className="flex-shrink-0">
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200">
            <Search size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;