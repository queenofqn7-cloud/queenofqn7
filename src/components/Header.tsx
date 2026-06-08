import React, { useState } from "react";
import { Menu, X, User } from "lucide-react";

interface HeaderProps {
  onOpenInquiry: (type: "speaking" | "profile" | "corporate") => void;
}

export default function Header({ onOpenInquiry }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#profile" },
    { label: "Curriculum", href: "#curriculum" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-outline-variant/30 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 md:px-12">
        {/* Brand Logo/Name */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-primary hover:text-brand-primary-container md:hidden"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <a href="#home" className="text-xl font-extrabold tracking-tight text-brand-primary">
            Han Hee-kyung
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold tracking-wide text-brand-on-surface-variant transition-colors hover:text-brand-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Admin/Profile Trigger */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onOpenInquiry("profile")}
            className="flex items-center gap-1.5 rounded-full bg-brand-surface-container-low px-4 py-1.5 text-xs font-semibold text-brand-primary transition-all hover:bg-brand-surface-container-high"
            id="quick-profile-btn"
          >
            <User className="h-3.5 w-3.5" />
            <span>Profile Request</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="border-b border-brand-outline-variant/20 bg-white px-6 py-4 md:hidden animate-fade-in" id="mobile-nav-panel">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-on-surface hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
