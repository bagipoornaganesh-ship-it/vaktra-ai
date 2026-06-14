import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import WhyUs from './components/WhyUs';
import CallSimulator from './components/CallSimulator';
import CallToAction from './components/CallToAction';
import Logo from './components/Logo';
import { Mail, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-gray-105 flex flex-col font-sans selection:bg-[#FF6B00]/40 selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onScrollToSimulator={() => scrollToSection('simulator')}
          onScrollToCta={() => scrollToSection('cta')}
        />

        {/* Features Section */}
        <Features />

        {/* Stats Section & How It Works Flow Section compiled inside WhyUs */}
        <WhyUs />

        {/* Live Call Simulator Sandbox */}
        <CallSimulator />

        {/* Pricing Section & Call to Action built inside CallToAction */}
        <CallToAction />
      </main>

      {/* Clean elegant professional footer with Orange ambient theme */}
      <footer className="bg-[#020202] border-t border-gray-900 py-14 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[150px] h-[150px] bg-[#FF6B00]/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Logo brand and brief footer */}
          <div className="flex flex-col gap-2">
            <Logo size={36} variant="horizontal" />
            <p className="text-2xs text-gray-500 font-sans max-w-sm mt-1 leading-relaxed">
              Automated high-fidelity qualification and CRM scheduler voice nodes designed custom for real estate businesses.
            </p>
          </div>

          {/* Quick contact / copyright */}
          <div className="flex flex-col items-center md:items-end gap-2.5">
            <span className="text-2xs text-gray-500 font-sans">
              Vaktra AI &copy; 2026. All rights reserved.
            </span>
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-400">
              <a href="mailto:support@vaktra.ai" className="hover:text-[#FF6B00] transition-all flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#FF6B00]" /> support@vaktra.ai
              </a>
              <span className="text-gray-800">|</span>
              <span className="text-gray-500 text-2xs flex items-center gap-1 font-semibold">
                Teams Excellence <Heart className="w-3 h-3 text-[#FF6B00] fill-[#FF6B00]" />
              </span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
