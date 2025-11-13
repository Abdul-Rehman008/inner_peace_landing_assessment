"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Practices", href: "#practices" },
    { name: "Resources", href: "#resources" },
    { name: "Contact", href: "#contact" },
  ];

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header>
      <nav>
        <Link href="#hero" className="logo">
          <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#667eea", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#764ba2", stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <circle cx="20" cy="20" r="18" fill="none" stroke="url(#logoGradient)" strokeWidth="2" />
            <circle cx="20" cy="20" r="14" fill="none" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.7" />
            <circle cx="20" cy="20" r="10" fill="none" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.5" />
            <circle cx="20" cy="20" r="6" fill="none" stroke="url(#logoGradient)" strokeWidth="0.5" opacity="0.3" />
            <circle cx="20" cy="20" r="3" fill="url(#logoGradient)" />
          </svg>
          <span className="logo-text">Inner Peace</span>
        </Link>

        <div className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link href={link.href} className="nav-link">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
