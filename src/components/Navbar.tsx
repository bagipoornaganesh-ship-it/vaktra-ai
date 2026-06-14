import React, { useState } from 'react';
import { PhoneCall, Menu, X, Sparkles } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#000000]/90 backdrop-blur-md border-b border-gray-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="hover:opacity-95 transition-all">
            <Logo size={42} variant="horizontal" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-semibold tracking-wide text-gray-300 hover:text-[#FF6B00] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-semibold tracking-wide text-gray-300 hover:text-[#FF6B00] transition-colors">
              How It Works
            </a>
            <a href="#simulator" className="text-sm font-semibold tracking-wide text-gray-300 hover:text-[#FF6B00] transition-colors">
              Try Simulator
            </a>
            <a
              href="#cta"
              className="px-5 py-2.5 text-xs font-extrabold tracking-wider uppercase text-white bg-gradient-to-r from-[#FF6B00] to-[#CC5500] hover:from-[#CC5500] hover:to-[#FF6B00] rounded-xl transition duration-300 border border-[#FF6B00]/20 shadow-[0_4px_25px_rgba(255,107,0,0.25)] flex items-center gap-2 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Sparkles className="w-4 h-4 text-white" /> Book a Demo
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#000000]/98 border-b border-gray-900 px-4 pt-2 pb-6 space-y-2 animate-fade-in">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-lg text-base font-semibold text-gray-300 hover:text-white hover:bg-gray-900 transition-all"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-lg text-base font-semibold text-gray-300 hover:text-white hover:bg-gray-900 transition-all"
          >
            How It Works
          </a>
          <a
            href="#simulator"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-lg text-base font-semibold text-gray-300 hover:text-white hover:bg-gray-900 transition-all"
          >
            Try Simulator
          </a>
          <div className="pt-2 px-3">
            <a
              href="#cta"
              onClick={() => setIsOpen(false)}
              className="w-full justify-center px-4 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#CC5500] rounded-xl flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Book a Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
