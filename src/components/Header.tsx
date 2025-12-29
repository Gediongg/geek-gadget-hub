import { Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import logoMain from "@/assets/logo-main.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  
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
    <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border/40 px-4 lg:px-8 py-2 md:py-3 relative z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center gap-2 flex-shrink-0 lg:w-48">
          <Link to="/">
            <img 
              src={logoMain} 
              alt="Geek Gadget" 
              className="h-12 md:h-16 lg:h-20 w-auto transition-transform hover:scale-105 duration-300" 
            />
          </Link>
        </div>

        {/* Desktop Navigation - centered */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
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
          
          {/* Vertical separator */}
          <div className="h-6 w-px bg-border mx-2"></div>
          
          {/* Categories Dropdown */}
          <DropdownMenu open={isCategoriesDropdownOpen} onOpenChange={setIsCategoriesDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1 px-5 py-2.5 rounded-lg text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 relative group">
                Categories
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isCategoriesDropdownOpen ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300"></span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              className="bg-background border-border shadow-xl z-50 min-w-[160px] rounded-xl"
              sideOffset={8}
              align="center"
            >
              {categoryItems.map((item) => (
                <DropdownMenuItem key={item.name} asChild className="focus:bg-transparent">
                  <Link
                    to={item.path}
                    className="cursor-pointer font-medium px-4 py-2.5 transition-all duration-300 hover:bg-accent/80 hover:text-primary flex items-center justify-center"
                  >
                    {item.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Right - Theme Toggle & Search */}
        <div className="flex items-center gap-1 flex-shrink-0 lg:w-48 lg:justify-end">
          <ThemeToggle />
          
          <button className="p-2 md:p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-300 hover:scale-105 active:scale-95">
            <Search className="w-5 h-5 md:w-[22px] md:h-[22px]" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;