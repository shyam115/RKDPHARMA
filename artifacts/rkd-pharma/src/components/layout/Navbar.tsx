import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/brands", label: "Brands" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 glass">
      <div className="bg-primary text-primary-foreground py-1.5">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs font-medium tracking-wide">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-secondary" /> +91 9537731072
            </span>
            <span className="flex items-center gap-2 hidden sm:flex">
              <Mail size={14} className="text-secondary" /> rkdpharma73@yahoo.com
            </span>
          </div>
          <div className="hidden md:block text-primary-foreground/80">Special Rates & Fast Services Since 2012</div>
        </div>
      </div>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/">
          <span className="text-2xl font-bold text-primary tracking-tight cursor-pointer flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
              <span className="text-lg">R</span>
            </div>
            RKD Pharma
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "text-sm font-semibold uppercase tracking-wide transition-colors hover:text-primary cursor-pointer border-b-2 py-1",
                  location === link.href
                    ? "text-primary border-primary"
                    : "text-slate-600 border-transparent",
                )}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Button asChild size="default" className="bg-secondary hover:bg-secondary/90 text-white rounded-none ml-4">
            <Link href="/contact">Get Quote</Link>
          </Button>
        </nav>

        <button className="md:hidden p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl py-6 px-6 flex flex-col gap-6 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "block text-lg font-semibold uppercase tracking-wide transition-colors cursor-pointer",
                  location === link.href ? "text-primary" : "text-slate-600",
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Button asChild className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-none mt-4 py-6 text-lg">
            <Link href="/contact" onClick={() => setIsOpen(false)}>Get Quote</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
