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
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="bg-primary text-primary-foreground py-1">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone size={12} /> +91 9825007296
            </span>
            <span className="flex items-center gap-1">
              <Mail size={12} /> rkdpharma73@yahoo.com
            </span>
          </div>
          <div className="hidden sm:block">Special Rates & Fast Services</div>
        </div>
      </div>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/">
          <span className="text-2xl font-bold text-primary tracking-tight cursor-pointer">
            RKD Pharma
          </span>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary cursor-pointer",
                  location === link.href
                    ? "text-primary"
                    : "text-muted-foreground",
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
                  "block text-lg font-medium transition-colors cursor-pointer",
                  location === link.href ? "text-primary" : "text-foreground",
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
