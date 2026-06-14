import React from 'react';
import { ArrowRight, Play, Sparkles, Check, PhoneCall, Volume2, ShieldCheck, Heart } from 'lucide-react';

interface HeroProps {
  onScrollToSimulator: () => void;
  onScrollToCta: () => void;
}

export default function Hero({ onScrollToSimulator, onScrollToCta }: HeroProps) {
  return (
    <div className="relative pt-32 pb-24 md:pt-40 md:pb-36 bg-[#000000] overflow-hidden">
      
      {/* Decorative floating orange orbs / particles in the background */}
      <div className="absolute top-[15%] left-[5%] w-72 h-72 bg-[#FF6B00]/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] bg-[#CC5500]/15 rounded-full blur-[130px] pointer-events-none"></div>
      
      {/* Interactive floating particle divs */}
      <div className="absolute top-[25%] left-[20%] w-3.5 h-3.5 bg-[#FF6B00] rounded-full blur-[2px] opacity-60 floating-particle-1 pointer-events-none"></div>
      <div className="absolute top-[75%] left-[10%] w-2 h-2 bg-[#CC5500] rounded-full opacity-40 floating-particle-2 pointer-events-none"></div>
      <div className="absolute top-[18%] right-[15%] w-4 h-4 bg-[#FF6B00] rounded-full blur-[1px] opacity-50 floating-particle-3 pointer-events-none"></div>
      <div className="absolute bottom-[40%] left-[45%] w-3 h-3 bg-[#FF6B00] rounded-full opacity-30 floating-particle-2 pointer-events-none"></div>

      {/* Grid mesh background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Sales Copy & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
            
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-wider text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/25 shadow-[0_0_15px_rgba(255,107,0,0.1)]">
              <Sparkles className="w-3.5 h-3.5" /> High-Fidelity Real Estate Voice AI
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display text-white leading-[1.12]">
              Never Miss Another <br />
              <span className="bg-gradient-to-r from-white via-gray-100 to-[#FF6B00] bg-clip-text text-transparent">
                Real Estate Lead
              </span>
            </h1>

            {/* Sound Wave Animation Container immediately near the main headline */}
            <div className="flex items-center gap-1.5 py-1 px-3 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-full">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-1">Voice Node Active</span>
              <div className="flex items-end gap-0.5 h-5">
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '70%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '40%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '85%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '50%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '95%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '30%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '60%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '20%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '45%' }}></span>
                <span className="w-0.5 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '80%' }}></span>
              </div>
            </div>

            {/* Subtext */}
            <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-sans font-normal">
              AI Voice Agents that qualify leads 24/7. Automatically screens buyer & seller intent, sets CRM calendars, and saves dozens of manual hours.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2">
              <button
                onClick={onScrollToCta}
                className="px-8 py-4 text-sm font-extrabold tracking-wider uppercase text-white bg-gradient-to-r from-[#FF6B00] to-[#CC5500] hover:from-[#CC5500] hover:to-[#FF6B00] rounded-2xl shadow-[0_8px_30px_rgba(255,107,0,0.35)] hover:shadow-[0_8px_40px_rgba(255,107,0,0.5)] transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Book a Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <button
                onClick={onScrollToSimulator}
                className="px-8 py-4 text-sm font-extrabold tracking-wider uppercase text-gray-200 hover:text-white bg-[#0A0A0A] hover:bg-[#121212] border border-gray-800 hover:border-[#FF6B00]/40 rounded-2xl transition duration-300 flex items-center justify-center gap-2 active:scale-95 group shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
              >
                <Play className="w-4 h-4 text-[#FF6B00] group-hover:scale-110 transition-transform duration-200" />
                Hear Demo
              </button>
            </div>

            {/* Quick stats grid below CTA */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-900 w-full mt-4">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black font-display text-white">100%</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">Coverage</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black font-display text-white">&lt; 3s</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">Response Time</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black font-display text-white">0</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">Missed Leads</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D animated phone/voice wave graphic client mockup */}
          <div className="lg:col-span-5 relative w-full flex justify-center perspective-container">
            
            {/* The 3D Rotated Glassmorphism Card */}
            <div className="rotated-3d-card relative w-full max-w-[370px] rounded-3xl bg-black/85 backdrop-blur-xl border border-gray-800/80 p-6 md:p-8 shadow-[0_20px_55px_rgba(0,0,0,0.9)] overflow-hidden glow-orange">
              
              {/* Card glossy reflection overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
              
              {/* Outer amber top corner spotlight */}
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-[#FF6B00]/15 rounded-full blur-lg pointer-events-none"></div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-[9px] font-mono font-bold tracking-widest text-[#FF6B00] bg-[#FF6B00]/10 px-2.5 py-0.5 rounded border border-[#FF6B00]/25">
                  NODE ACTIVE
                </div>
              </div>

              {/* Inbound Simulator Graphic */}
              <div className="space-y-4">
                
                {/* Simulated Real Time Dial Box */}
                <div className="bg-[#0D0D0D]/90 border border-[#FF6B00]/20 rounded-2xl p-4 flex items-center justify-between transition hover:border-[#FF6B00]/40">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00] animate-pulse">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Core AI Switch</span>
                      <span className="text-xs font-bold text-white block">Call Sandbox (Seller Agent)</span>
                    </div>
                  </div>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 font-extrabold uppercase tracking-wide">
                    Live Call
                  </span>
                </div>

                {/* Animated voice sound wave graphic block */}
                <div className="bg-[#050505] border border-gray-900 rounded-2xl p-4 relative">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Acoustic Feed</span>
                    <span className="text-[9px] text-[#FF6B00] font-mono flex items-center gap-1">
                      <Volume2 className="w-3 h-3 animate-bounce" /> Status: Speaking
                    </span>
                  </div>
                  
                  {/* Real-time spectrum peaks */}
                  <div className="flex items-end justify-center gap-1.5 h-12 bg-[#080808] rounded-xl border border-gray-900 px-4 py-2 mb-4">
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '30%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '70%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '40%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '90%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '60%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '20%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '80%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '50%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '95%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '65%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '45%' }}></span>
                    <span className="w-1 bg-[#FF6B00] rounded-full wave-bar" style={{ height: '75%' }}></span>
                  </div>

                  {/* Sample Dialogue preview bubble */}
                  <div className="space-y-2 text-2xs font-medium">
                    <div className="flex gap-2">
                      <span className="text-[#FF6B00] font-extrabold select-none">AI Agent:</span>
                      <p className="text-gray-300 leading-relaxed">
                        Are you looking to list in the next 30 days?
                      </p>
                    </div>
                  </div>
                </div>

                {/* Extracted metadata values */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#050505] border border-gray-900 p-3 rounded-xl flex flex-col gap-0.5">
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Prospect Intent</span>
                    <span className="text-xs font-black text-[#FF6B00] tracking-wide uppercase">Urgent Sale</span>
                  </div>
                  <div className="bg-[#050505] border border-gray-900 p-3 rounded-xl flex flex-col gap-0.5">
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">CRM Sync</span>
                    <span className="text-xs font-black text-green-500 tracking-wide uppercase">Pre-Approved</span>
                  </div>
                </div>

                {/* Secure certification seal */}
                <div className="bg-[#FF6B00]/5 border border-gray-900 rounded-xl px-3 py-2 flex items-center justify-between text-2xs font-semibold text-gray-400">
                  <span className="flex items-center gap-1 font-bold text-gray-300">
                    <Check className="w-3.5 h-3.5 text-[#FF6B00]" /> Lead Qualified Securely
                  </span>
                  <span className="text-[9px] font-mono text-gray-600">Vaktra Secure TLS</span>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
