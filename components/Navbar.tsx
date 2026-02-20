"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block bg-fenceco-dark text-white/80 text-xs py-2 px-4 text-center tracking-wider font-semibold">
        SERVING BRONX, BROOKLYN, MANHATTAN, QUEENS & WESTCHESTER COUNTY
      </div>
      <nav className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-fenceco-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="font-bold text-2xl text-fenceco-dark">
                Gun Hill <span className="text-fenceco-primary">Fence Co</span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                {links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-fenceco-text hover:text-fenceco-primary transition-colors font-medium text-sm tracking-wide"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              
              <Link
                href="/contact"
                className="flex items-center gap-2 bg-fenceco-primary hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold transition-all shadow-md hover:shadow-lg"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Free Estimate</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-fenceco-text hover:text-fenceco-primary focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn("md:hidden absolute w-full bg-white shadow-lg transition-all duration-300 ease-in-out", isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden")}>
          <div className="px-4 pt-2 pb-6 space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-medium text-fenceco-text hover:text-fenceco-primary hover:bg-fenceco-light rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <a
                href="tel:9144231000"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-fenceco-primary hover:bg-orange-600 text-white px-4 py-3 rounded-full font-bold"
              >
                <PhoneCall className="w-5 h-5" />
                Call (914) 423-1000
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
