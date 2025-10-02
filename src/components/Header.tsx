import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import logoLight from "@/assets/logo-light.svg";
import logoDark from "@/assets/logo-dark.svg";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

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
  
  const navigationItems = [
    "Home", 
    "Deals", 
    "Top Review"
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-background border-b border-border px-4 lg:px-8 py-4 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center gap-4">
        {/* Left - Logo */}
        <div className="flex-shrink-0">
          <img 
            src={getLogoSrc()} 
            alt="Geek Gadget" 
            className="h-15 lg:h-20 w-auto"
          />
        </div>

        {/* Center - Desktop Navigation */}
        <NavigationMenu className="hidden md:flex justify-center">
          <NavigationMenuList>
            {navigationItems.map((item) => (
              <NavigationMenuItem key={item}>
                <NavigationMenuLink 
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className={navigationMenuTriggerStyle()}
                >
                  {item}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right - Theme Toggle, Search and Mobile Menu Toggle */}
        <div className="flex items-center gap-2 justify-end">
          <ThemeToggle />
          
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200" aria-label="Search">
            <Search size={24} />
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg z-50">
          <nav className="px-4 py-4 space-y-4">
            {navigationItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;