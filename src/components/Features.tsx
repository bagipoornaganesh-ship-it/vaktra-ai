import React from 'react';
import * as Icons from 'lucide-react';
import { FEATURE_LIST } from '../data';

export default function Features() {
  return (
    <div id="features" className="py-28 bg-[#000000] relative overflow-hidden border-t border-gray-900/40">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[30%] right-[5%] w-[350px] h-[350px] bg-[#FF6B00]/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] bg-[#CC5500]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/25 mb-4 uppercase">
            PRODUCT CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-white mb-4">
            Powerful Automated Solution For Real Estate Growth
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm sm:text-base font-sans max-w-2xl mx-auto">
            Scale your operations and stop chasing voice messages. Our AI platform manages callers, vets intentions, and books hot schedules instantly with absolute precision.
          </p>
        </div>

        {/* Features Content Cards Grid (3 cards as requested) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURE_LIST.map((item) => {
            // Dynamically lookup the icon component from Lucide-React
            const LucideIcon = (Icons as any)[item.icon] || Icons.HelpCircle;

            return (
              <div
                key={item.id}
                className="group relative rounded-3xl bg-[#0A0A0A]/90 border border-gray-900 px-6 py-8 flex flex-col items-start gap-5 transition-all duration-300 hover:bg-[#121212] hover:border-[#FF6B00]/40 hover:translate-y-[-4px] shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[#FF6B00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                {/* Icon wrapper */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121212] to-[#010101] border border-gray-900 text-[#FF6B00] flex items-center justify-center relative shadow-sm group-hover:text-white group-hover:border-[#FF6B00]/30 transition-all duration-300">
                  <LucideIcon className="w-6 h-6" />
                </div>

                {/* Text Title & desc */}
                <div className="flex flex-col gap-2.5 relative">
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#FF6B00] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Sub-Visual Banner */}
        <div className="mt-20 rounded-3xl border border-gray-900 bg-[#0A0A0A]/50 p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF6B00]/30 to-transparent"></div>
          
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex items-center justify-center text-[#FF6B00] shrink-0">
              <Icons.Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-extrabold text-white">Full CRM Integration Ecosystem</h4>
              <p className="text-xs text-gray-400 mt-0.5 leading-relaxed max-w-xl font-sans">
                Vaktra AI hooks cleanly into your existing CRM (KvCore, Command, Salesforce, Follow Up Boss) or custom webhooks, pushing qualified notes as soon as calls finish.
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2.5 shrink-0">
            {['KvCore', 'Follow Up Boss', 'Salesforce', 'Zapier'].map((crm) => (
              <span
                key={crm}
                className="px-3.5 py-1.5 rounded-lg border border-gray-900 bg-[#000000] text-[10px] font-mono text-gray-400 font-bold"
              >
                {crm}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
