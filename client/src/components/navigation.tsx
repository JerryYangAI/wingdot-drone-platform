import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { COMPANY_INFO, NAVIGATION_LINKS } from "@/lib/constants";
import LanguageSwitcher from "./language-switcher";

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-electric/20" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center group" data-testid="logo">
            <div className="text-2xl font-display font-bold text-electric group-hover:text-electric/80 transition-colors">
              {COMPANY_INFO.name}
            </div>
            <div className="ml-2 text-sm text-gray-400">{COMPANY_INFO.domain}</div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-white hover:text-electric transition-colors ${
                  location === link.href ? 'text-electric' : ''
                }`}
                data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                {link.label}
              </Link>
            ))}
            
            <LanguageSwitcher />
            
            <Button 
              className="bg-electric text-black hover:bg-electric/90 animate-pulse-glow"
              data-testid="book-now-button"
            >
              Book Now
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="mobile-menu-trigger">
                  <Menu className="h-6 w-6 text-white" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-navy border-electric/20">
                <div className="flex flex-col space-y-6 mt-8">
                  {NAVIGATION_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-white hover:text-electric transition-colors text-lg ${
                        location === link.href ? 'text-electric' : ''
                      }`}
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  
                  <div className="pt-4 border-t border-electric/20">
                    <LanguageSwitcher />
                  </div>
                  
                  <Button 
                    className="bg-electric text-black hover:bg-electric/90 w-full"
                    onClick={() => setIsOpen(false)}
                    data-testid="mobile-book-now-button"
                  >
                    Book Now
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
