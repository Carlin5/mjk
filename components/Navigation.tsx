"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { 
    name: "Services", 
    href: "/services",
    dropdown: [
      { name: "Construction", href: "/services/construction" },
      { name: "Cleaning Services", href: "/services/cleaning" },
      { name: "Consulting", href: "/services/consulting" },
    ]
  },
  { 
    name: "Projects", 
    href: "/projects",
    dropdown: [
      { name: "Completed Projects", href: "/projects/completed" },
      { name: "Ongoing Projects", href: "/projects/ongoing" },
      { name: "Architectural Designs", href: "/architectural-structures" },
    ]
  },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled 
            ? "bg-white/95 backdrop-blur-md shadow-lg py-3" 
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className={cn(
                  "w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl transition-colors",
                  isScrolled 
                    ? "bg-mjk-blue text-white" 
                    : "bg-white text-mjk-blue"
                )}
              >
                MJK
              </motion.div>
              <div className="hidden sm:block">
                <span className={cn(
                  "font-bold text-lg leading-tight block transition-colors",
                  isScrolled ? "text-mjk-blue" : "text-white"
                )}>
                  MJK Associated
                </span>
                <span className={cn(
                  "text-xs block transition-colors",
                  isScrolled ? "text-mjk-brown" : "text-white/80"
                )}>
                  Consultants Ltd
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1",
                      isScrolled
                        ? "text-slate-700 hover:text-mjk-blue hover:bg-mjk-blue/10"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {link.name}
                    {link.dropdown && (
                      <ChevronDown className="w-4 h-4 transition-transform" />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {link.dropdown && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden"
                      >
                        {link.dropdown.map((item, idx) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="block px-4 py-3 text-sm text-slate-700 hover:bg-mjk-blue hover:text-white transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="tel:+256701234567"
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors",
                  isScrolled ? "text-mjk-blue" : "text-white"
                )}
              >
                <Phone className="w-4 h-4" />
                +256 701 234 567
              </a>
              <Link
                href="/contact"
                className={cn(
                  "px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 btn-shine",
                  isScrolled
                    ? "bg-mjk-blue text-white hover:bg-mjk-blue-light"
                    : "bg-white text-mjk-blue hover:bg-mjk-gold"
                )}
              >
                Get Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2 rounded-lg transition-colors",
                isScrolled
                  ? "text-mjk-blue hover:bg-mjk-blue/10"
                  : "text-white hover:bg-white/10"
              )}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="absolute right-0 top-0 h-full w-80 max-w-full bg-white shadow-2xl">
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <span className="font-bold text-xl text-mjk-blue">Menu</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <nav className="space-y-2">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-4 py-3 text-slate-700 font-medium rounded-lg hover:bg-mjk-blue/10 hover:text-mjk-blue transition-colors"
                      >
                        {link.name}
                      </Link>
                      {link.dropdown && (
                        <div className="ml-4 mt-1 space-y-1">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block px-4 py-2 text-sm text-slate-500 hover:text-mjk-blue transition-colors"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-slate-200">
                  <a 
                    href="tel:+256701234567"
                    className="flex items-center gap-3 px-4 py-3 text-mjk-blue font-medium"
                  >
                    <Phone className="w-5 h-5" />
                    +256 701 234 567
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mt-4 block w-full px-4 py-3 bg-mjk-blue text-white text-center font-semibold rounded-lg hover:bg-mjk-blue-light transition-colors"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
