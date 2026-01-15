"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/src/components/ui/AppIcon";

interface HeaderProps {
  className?: string;
}

const Header = ({ className = "" }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: "Home", href: "/homepage", icon: "HomeIcon" },
    { label: "Menu", href: "/menu", icon: "BookOpenIcon" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-card shadow-warm ${className}`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 md:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/homepage"
            className="flex items-center space-x-2 hover:opacity-80 transition-smooth"
          >
            <div className="relative w-10 h-10">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <circle cx="20" cy="20" r="18" fill="var(--color-primary)" />
                <path
                  d="M20 8C15.5817 8 12 11.5817 12 16C12 18.5 13.5 21 15.5 23C16.5 24 17.5 24.5 18.5 25C19 25.25 19.5 25.5 20 25.5C20.5 25.5 21 25.25 21.5 25C22.5 24.5 23.5 24 24.5 23C26.5 21 28 18.5 28 16C28 11.5817 24.4183 8 20 8Z"
                  fill="var(--color-accent)"
                />
                <ellipse
                  cx="20"
                  cy="16"
                  rx="3"
                  ry="4"
                  fill="var(--color-background)"
                />
                <path
                  d="M18 28C18 28 16 29 16 30.5C16 31.5 16.5 32 17.5 32H22.5C23.5 32 24 31.5 24 30.5C24 29 22 28 22 28"
                  stroke="var(--color-primary)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-xl font-headline font-semibold text-primary hidden sm:block">
              Shilanui Cafe
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 px-4 py-2 rounded-md text-foreground hover:bg-muted hover:text-primary transition-smooth"
              >
                <Icon name={item.icon as any} size={20} variant="outline" />
                <span className="font-body font-normal">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/menu"
              className="px-6 py-2.5 bg-cta text-cta-foreground rounded-md font-cta font-semibold hover:shadow-warm-lg hover:-translate-y-0.5 transition-smooth"
            >
              Reserve Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md hover:bg-muted transition-smooth"
            aria-label="Toggle mobile menu"
          >
            <Icon
              name={isMobileMenuOpen ? "XMarkIcon" : "Bars3Icon"}
              size={24}
              variant="outline"
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border animate-slide-up">
            <nav className="flex flex-col py-4 px-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 rounded-md text-foreground hover:bg-muted hover:text-primary transition-smooth"
                >
                  <Icon name={item.icon as any} size={20} variant="outline" />
                  <span className="font-body font-normal">{item.label}</span>
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <Link
                  href="/menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full px-6 py-3 bg-cta text-cta-foreground text-center rounded-md font-cta font-semibold hover:shadow-warm-lg transition-smooth"
                >
                  Reserve Table
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
