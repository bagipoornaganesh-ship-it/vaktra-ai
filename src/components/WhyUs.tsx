import React from 'react';
import { HOW_IT_WORKS_STEPS, STAT_LIST } from '../data';
import { Phone, Sparkles, Send, ShieldCheck, Clock, Zap } from 'lucide-react';

export default function WhyUs() {
  return (
    <div className="bg-[#000000] text-gray-100">
      
      {/* SECTION 3: Stats Section */}
      <section id="stats" className="py-20 relative overflow-hidden border-t border-b border-gray-950">
        {/* Subtle orange mesh behind stats */}
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#FF6B00]/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {STAT_LIST.map((stat) => (
              <div 
                key={stat.id} 
                className="group relative rounded-3xl bg-[#0A0A0A] border border-gray-900 hover:border-[#FF6B00]/25 p-8 text-center transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between"
              >
                {/* Horizontal progress accent line on top of each stat card */}
                <span className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-[#FF6B00]/40 to-transparent group-hover:via-[#FF6B00] transition-all duration-300"></span>

                <div>
                  {/* Metric Display */}
                  <span className="block text-4xl sm:text-5xl font-black font-display text-white group-hover:text-[#FF6B00] transition-colors duration-300 tracking-tight mb-2.5">
                    {stat.value}
                  </span>
                  
                  {/* Label Title */}
                  <h3 className="text-base sm:text-lg font-bold text-gray-200 mb-2">
                    {stat.label}
                  </h3>
                </div>

                {/* Narrative description */}
                <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed mt-2 max-w-xs mx-auto">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: How It Works Section */}
      <section id="how-it-works" className="py-32 relative overflow-hidden border-b border-gray-950">
        
        {/* Abstract glowing graphics */}
        <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] bg-[#FF6B00]/5 rounded-full blur-[110px] pointer-events-none"></div>
        <div className="absolute bottom-[15%] right-[-10%] w-[450px] h-[450px] bg-[#CC5500]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Title */}
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/25 mb-4 uppercase">
              STRATEGY FLOW
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-white mb-4">
              How Vaktra AI Powers Your Pipeline
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base font-sans max-w-xl mx-auto">
              Our continuous real-time qualification protocol functions seamlessly across three integrated stages:
            </p>
          </div>

          {/* 3 Chronological steps progression */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative">
            
            {/* Visual connector line that flows between steps on desktop */}
            <div className="hidden lg:block absolute top-[55px] inset-x-24 h-[1px] bg-gradient-to-r from-[#FF6B00]/10 via-[#FF6B00]/30 to-[#FF6B00]/10 -z-10"></div>

            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              // Custom icon selection to make steps incredibly high fidelity
              const StepIcons = [Phone, ShieldCheck, Send];
              const SelectedIcon = StepIcons[idx];

              return (
                <div 
                  key={step.stepNumber}
                  className="group flex flex-col items-center lg:items-start text-center lg:text-left gap-4 bg-[#0A0A0A] border border-gray-900 rounded-3xl p-8 hover:border-[#FF6B00]/30 transition-all duration-300 relative shadow-[0_15px_35px_rgba(0,0,0,0.7)]"
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    {/* The step number indicator badge */}
                    <span className="text-sm font-mono font-black text-gray-500 group-hover:text-[#FF6B00] transition-colors">
                      {step.stepNumber}
                    </span>
                    
                    {/* Visual icon badge */}
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#FF6B00] flex items-center justify-center">
                      <SelectedIcon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body Copy */}
                  <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed mt-1">
                    {step.description}
                  </p>
                </div>
              );
            })}

          </div>

          {/* Value comparison micro panel */}
          <div className="mt-20 rounded-3xl border border-gray-900 bg-gradient-to-b from-[#0A0A0A] to-[#010101] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
            <div className="space-y-2 text-left shrink">
              <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-widest block">Comparative Efficiency</span>
              <h4 className="text-lg sm:text-xl font-bold text-white">Traditional Responding vs Vaktra AI</h4>
              <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl leading-relaxed">
                While traditional agencies waste hours in back-and-forth telephone tags or lose prospects to slow response times, Vaktra completes full screening and pushes calendar bookings in minutes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
              <div className="border border-red-950/30 bg-red-950/5 px-5 py-3.5 rounded-2xl text-left max-w-xs">
                <span className="text-[9px] font-black text-red-400 tracking-wider uppercase block">Traditional Response</span>
                <span className="text-sm font-extrabold text-white block mt-0.5">4.2 Hours Average</span>
              </div>
              <div className="border border-[#FF6B00]/30 bg-[#FF6B00]/5 px-5 py-3.5 rounded-2xl text-left max-w-xs glow-orange">
                <span className="text-[9px] font-black text-[#FF6B00] tracking-wider uppercase block">Vaktra Response</span>
                <span className="text-sm font-extrabold text-green-400 block mt-0.5">Immediate (&lt; 3 Sec)</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
