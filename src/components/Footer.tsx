import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logoMain from "@/assets/logo-main.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo/Brand */}
          <Link to="/" className="transition-transform hover:scale-105 duration-300">
            <img src={logoMain} alt="Geek Gadget" className="h-16 w-auto" />
          </Link>
          
          {/* Social Media Icons */}
          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              aria-label="YouTube"
            >
              <Youtube size={20} />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
          
          {/* Copyright Notice */}
          <div className="text-sm text-muted-foreground text-center">
            <p>&copy; {currentYear} Geek Gadget. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;