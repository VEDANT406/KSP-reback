import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="border-2 border-accent rounded px-3 py-1">
              <span className="text-primary font-bold text-xl">Krishak-Saarathi</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-foreground hover:text-primary transition-colors">
                Products <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card">
                <DropdownMenuItem>
                  <Link to="/product-sense" className="w-full">Sense</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="/product-analyze" className="w-full">Analyze</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="/product-act" className="w-full">Act</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-foreground hover:text-primary transition-colors">
                Solutions <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card">
                <DropdownMenuItem>
                  <Link to="/solutions" className="w-full">All Solutions</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/our-story" className="text-foreground hover:text-primary transition-colors">
              Our story
            </Link>
            <Link to="/life-at-krishak-saarathi" className="text-foreground hover:text-primary transition-colors">
              Life at Krishak-Saarathi
            </Link>
            <Link to="/testimonials" className="text-foreground hover:text-primary transition-colors">
              Testimonials
            </Link>
          </div>

          <div className="hidden md:block">
            <Button asChild variant="outline">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link to="/" className="block text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/product-sense" className="block text-foreground hover:text-primary transition-colors pl-4">
              Sense
            </Link>
            <Link to="/product-analyze" className="block text-foreground hover:text-primary transition-colors pl-4">
              Analyze
            </Link>
            <Link to="/product-act" className="block text-foreground hover:text-primary transition-colors pl-4">
              Act
            </Link>
            <Link to="/our-story" className="block text-foreground hover:text-primary transition-colors">
              Our story
            </Link>
            <Link to="/life-at-krishak-saarathi" className="block text-foreground hover:text-primary transition-colors">
              Life at Krishak-Saarathi
            </Link>
            <Link to="/testimonials" className="block text-foreground hover:text-primary transition-colors">
              Testimonials
            </Link>
            <Button asChild variant="outline" className="w-full">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
