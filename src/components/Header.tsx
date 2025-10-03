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
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 px-4 lg:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center gap-4">
        {/* Navigation Icon & Logo - Left */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button 
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300"
                aria-label="Categories menu"
              >
                <Menu size={24} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-background/95 backdrop-blur-md border-border z-50 shadow-lg">
              {categoryItems.map((item) => (
                <DropdownMenuItem key={item} asChild>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="cursor-pointer"
                  >
                    {item}
                  </a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <img 
            src={getLogoSrc()} 
            alt="Geek Gadget" 
            className="h-15 lg:h-20 w-auto"
          />
        </div>

        {/* Desktop Navigation - Center */}
        <nav className="hidden md:flex items-center justify-center space-x-8">
          {navigationItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-muted-foreground hover:text-foreground transition-all duration-300 font-medium group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Side - Theme Toggle & Search */}
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          
          <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300">
            <Search size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border/50 shadow-lg z-50 animate-in slide-in-from-top duration-300">
          <nav className="px-4 py-4 space-y-4">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-foreground mb-2">Navigation</h3>
              {navigationItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-lg px-3 transition-all duration-300 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">Categories</h3>
              {categoryItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-lg px-3 transition-all duration-300 font-medium py-2"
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