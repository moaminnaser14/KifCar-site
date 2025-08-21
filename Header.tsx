import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState("fr");
  const location = useLocation();

  const navItems = [
    { href: "/", label: "Accueil" },
    { href: "/catalogue", label: "Catalogue" },
    { href: "/about", label: "À propos" },
    { href: "/contact", label: "Contact" },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  const toggleLanguage = (lang: string) => {
    setLanguage(lang);
    // TODO: Implement language switching logic
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/lovable-uploads/ac97649a-6e2d-42ca-a449-59831c7b25fc.png" 
              alt="KifCar Logo" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActivePath(item.href)
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden md:flex items-center space-x-1">
                  <span className="text-lg">{language === "fr" ? "🇫🇷" : "🇩🇿"}</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background border">
                <DropdownMenuItem 
                  onClick={() => toggleLanguage("fr")}
                  className={language === "fr" ? "bg-muted" : ""}
                >
                  <span className="mr-2">🇫🇷</span>
                  Français
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => toggleLanguage("ar")}
                  className={language === "ar" ? "bg-muted" : ""}
                >
                  <span className="mr-2">🇩🇿</span>
                  العربية
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Contact Buttons */}
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                <span className="hidden lg:inline">+213 555 123 456</span>
              </Button>
              <Button 
                className="whatsapp-pulse text-white"
                size="sm"
                onClick={() => window.open("https://wa.me/213555123456", "_blank")}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t animate-slide-in">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm font-medium px-4 py-2 rounded-md transition-colors ${
                    isActivePath(item.href)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-primary hover:bg-muted"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Actions */}
              <div className="px-4 pt-4 border-t space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  +213 555 123 456
                </Button>
                <Button 
                  className="w-full justify-start whatsapp-pulse text-white"
                  onClick={() => window.open("https://wa.me/213555123456", "_blank")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
                
                {/* Mobile Language Selector */}
                <div className="flex space-x-2 pt-2">
                  <Button 
                    variant={language === "fr" ? "default" : "ghost"} 
                    size="sm" 
                    className="flex-1"
                    onClick={() => toggleLanguage("fr")}
                  >
                    🇫🇷 Français
                  </Button>
                  <Button 
                    variant={language === "ar" ? "default" : "ghost"} 
                    size="sm" 
                    className="flex-1"
                    onClick={() => toggleLanguage("ar")}
                  >
                    🇩🇿 العربية
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;