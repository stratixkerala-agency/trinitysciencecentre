"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ClayButton } from "@/components/clay/ClayButton";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Why Us", href: "#why-us" },
  { name: "Results", href: "#results" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "mt-2" : "mt-0"
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto rounded-[32px] transition-all duration-300 flex items-center justify-between px-8",
          scrolled
            ? "h-20 bg-white/70 backdrop-blur-xl shadow-clayCard border border-white/20"
            : "h-24 bg-transparent"
        )}
      >
        {/* Logo */}
        <a href="#" className="flex flex-col">
          <span className="text-2xl font-black text-clay-accent tracking-tight leading-none" style={{ fontFamily: 'var(--font-nunito)' }}>
            TRINITY
          </span>
          <span className="text-[10px] font-bold text-clay-muted uppercase tracking-[0.2em]">
            Science Centre
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-clay-foreground hover:text-clay-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <ClayButton size="sm">Enquire Now</ClayButton>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-clay-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-28 left-6 right-6 md:hidden bg-white/90 backdrop-blur-2xl rounded-[32px] shadow-clayCard border border-white/20 p-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xl font-bold text-clay-foreground text-center"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <ClayButton onClick={() => setIsOpen(false)}>Enquire Now</ClayButton>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
