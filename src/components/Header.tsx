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
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const { theme } = useTheme();

  const getLogoSrc = () => {
    if (theme === "dark") return logoDark;
    if (theme === "light") return logoLight;
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isDarkMode ? logoDark : logoLight;
  };

  const categoryItems = ["Laptops", "Phones", "Tablets", "Game console", "Wearables"];
  const navigationItems = ["Home", "Deals", "Top Review"];

  return (
    <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border/40 px-4 lg:px-8 py-3 relative z-50 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center gap-4">
        {/* Navigation Icon & Logo - Left */}
        <div className="flex items-center gap-4 flex-shrink-0">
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
                        ? "opacity-0 rotate-90 scale-0"
                        : "opacity-100 rotate-0 scale-100"
                    }`}
                  />
                  <X
                    size={22}
                    className={`absolute inset-0 transition-all duration-300 ${
                      isCategoryMenuOpen
                        ? "opacity-100 rotate-0 scale-100"
                        : "opacity-0 -rotate-90 scale-0"
                    }`}
                  />
                </div>
              </button>
            </DropdownMenuTrigger>

            {/* ✅ Dropdown Menu Content - Centered + Animated */}
            <DropdownMenuContent
              className="
                flex flex-col items-center justify-center text-center
                bg-background/95 backdrop-blur-md border border-border
                shadow-2xl z-50 min-w-[200px] rounded-xl overflow-hidden
                animate-in fade-in-0 slide-in-from-top-2 duration-300
                py-4
              "
              sideOffset={8}
              align="center"
            >
              {categoryItems.map((item, index) => (
                <DropdownMenuItem
                  key={item}
                  asChild
                  className="
                    focus:bg-transparent justify-center w-full
                    opacity-0 animate-in fade-in-0 slide-in-from-bottom-3
                    duration-500 ease-out
                  "
                  style={{
                    animationDelay: `${index * 80 + 100}ms`,
                    animationFillMode: "forwards",
                  }}
                >
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="
                      cursor-pointer font-medium px-4 py-2.5 w-full
                      flex items-center justify-center text-center
                      transition-all duration-300 hover:bg-accent/80 hover:text-primary
                      relative group
                    "
                  >
                    <span className="relative">
                      {item}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                    </span>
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
    </header>
  );
};

export default Header;
