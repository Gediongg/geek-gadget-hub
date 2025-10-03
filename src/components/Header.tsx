import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import logoLight from "@/assets/logo-light.svg";
import logoDark from "@/assets/logo-dark.svg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme } = useTheme();
  
  const getLogoSrc = () => {
    if (theme === "dark") return logoDark;
    if (theme === "light") return logoLight;
    // For system theme, check actual preference
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isDarkMode ? logoDark : logoLight;
  };
  
  const categoryItems = [
    "Laptops", 
    "Phones", 
    "Tablets", 
    "Cameras", 
    "Wearables"
  ];

  const navigationItems = [
    "Home",
    "Deals",
    "Top Review"
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border/40 px-4 lg:px-8 py-3 relative z-50 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center gap-4">
        {/* Navigation Icon & Logo - Left */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button 
                className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 hover:scale-105 active:scale-95"
                aria-label="Categories menu"
              >
                <Menu size={22} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-background/95 backdrop-blur-sm border-border shadow-lg z-50 min-w-[180px] animate-in fade-in-0 zoom-in-95">
              {categoryItems.map((item) => (
                <DropdownMenuItem key={item} asChild>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="cursor-pointer font-medium hover:bg-accent transition-colors"
                  >
                    {item}
                  </a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex-shrink-0">
            <img 
              src={getLogoSrc()} 
              alt="Geek Gadget" 
              className="h-24 lg:h-28 w-auto transition-transform hover:scale-105 duration-300" 
            />
          </div>
        </div>

        {/* Desktop Navigation - Center */}
        <nav className="hidden md:flex items-center justify-center gap-1">
          {navigationItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-5 py-2.5 rounded-lg text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 relative group"
            >
              {item}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* Right Side - Theme Toggle & Search */}
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          
          <button className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 hover:scale-105 active:scale-95">
            <Search size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border shadow-xl z-50 animate-in slide-in-from-top duration-300">
          <nav className="px-4 py-6 space-y-6">
            <div className="mb-4">
              <h3 className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-3">Navigation</h3>
              {navigationItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-foreground hover:text-primary hover:translate-x-2 transition-all duration-300 font-medium py-2.5 px-3 rounded-lg hover:bg-accent/50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
            <div>
              <h3 className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-3">Categories</h3>
              {categoryItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-foreground hover:text-primary hover:translate-x-2 transition-all duration-300 font-medium py-2.5 px-3 rounded-lg hover:bg-accent/50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;