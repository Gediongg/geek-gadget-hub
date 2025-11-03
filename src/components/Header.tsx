import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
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
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const { theme } = useTheme();
  
  const getLogoSrc = () => {
    if (theme === "dark") return logoDark;
    if (theme === "light") return logoLight;
    // For system theme, check actual preference
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isDarkMode ? logoDark : logoLight;
  };
  
  const categoryItems = [
    { name: "Laptops", path: "/laptops" },
    { name: "Phones", path: "/phones" },
    { name: "Tablets", path: "/tablets" },
    { name: "Game console", path: "/game-console" },
    { name: "Wearables", path: "/wearables" }
  ];

  const navigationItems = [
    { name: "Home", path: "/" },
    { name: "Deals", path: "/deals" },
    { name: "Top Review", path: "/top-review" }
  ];

  return (
    <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border/40 px-4 lg:px-8 py-3 relative z-50 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center gap-2 md:gap-4">
        {/* Navigation Icon & Logo - Left */}
        <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
          <DropdownMenu open={isCategoryMenuOpen} onOpenChange={setIsCategoryMenuOpen}>
            <DropdownMenuTrigger asChild>
              <button 
                className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 hover:scale-105 active:scale-95 relative group"
                aria-label="Categories menu"
              >
                <div className="relative w-[22px] h-[22px]">
                  <Menu 
                    size={22} 
                    className={`absolute inset-0 transition-all duration-300 ${
                      isCategoryMenuOpen 
                        ? 'opacity-0 rotate-90 scale-0' 
                        : 'opacity-100 rotate-0 scale-100'
                    }`} 
                  />
                  <X 
                    size={22} 
                    className={`absolute inset-0 transition-all duration-300 ${
                      isCategoryMenuOpen 
                        ? 'opacity-100 rotate-0 scale-100' 
                        : 'opacity-0 -rotate-90 scale-0'
                    }`} 
                  />
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              className="bg-background/95 backdrop-blur-md border-border shadow-2xl z-50 min-w-[200px] rounded-xl overflow-hidden animate-in slide-in-from-top-2 duration-300"
              sideOffset={8}
              align="center"
            >
              {categoryItems.map((item, index) => (
                <DropdownMenuItem 
                  key={item.name} 
                  asChild
                  className="focus:bg-transparent"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <Link
                    to={item.path}
                    className="cursor-pointer font-medium px-4 py-3 transition-all duration-300 hover:bg-accent/80 hover:text-primary relative group flex items-center justify-center animate-in fade-in-0 slide-in-from-top-2"
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/" className="flex-shrink-0">
            <img 
              src={getLogoSrc()} 
              alt="Geek Gadget" 
              className="h-24 lg:h-28 w-auto transition-transform hover:scale-105 duration-300" 
            />
          </Link>
        </div>

        {/* Desktop Navigation - Center */}
        <nav className="hidden md:flex items-center justify-center gap-1">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="px-5 py-2.5 rounded-lg text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 relative group"
            >
              {item.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Right Side - Theme Toggle & Search */}
        <div className="flex items-center justify-end gap-1 md:gap-2">
          <ThemeToggle />
          
          <button className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 hover:scale-105 active:scale-95">
            <Search size={22} />
          </button>
        </div>
      </div>

    </header>
  );
};

export default Header;