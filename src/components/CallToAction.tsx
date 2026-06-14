import React, { useState } from 'react';
import { Sparkles, Send, ShieldCheck, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

export default function CallToAction() {
  const [calendlyOpened, setCalendlyOpened] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    agency: '',
    timeSlot: 'Deploy Inbound Node Line ASAP'
  });
  const [bookingFinished, setBookingFinished] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const leadId = 'lead_' + Math.random().toString(36).substring(2, 15);
    const path = `leads/${leadId}`;

    try {
      const dataToSave = {
        fullName: formState.name,
        businessEmail: formState.email,
        company: formState.agency || '',
        phoneNumber: formState.phone,
        accessPreference: formState.timeSlot,
        timestamp: serverTimestamp()
      };

      await setDoc(doc(db, 'leads', leadId), dataToSave);
      setBookingFinished(true);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch (wrappedError) {
        if (wrappedError instanceof Error) {
          try {
            const parsed = JSON.parse(wrappedError.message);
            setErrorMessage(parsed.error || wrappedError.message);
          } catch {
            setErrorMessage(wrappedError.message);
          }
        } else {
          setErrorMessage("Failed to save booking. Please try again.");
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#000000] text-gray-100 font-sans">
      
      {/* SECTION 7: CTA Section */}
      <section id="cta" className="py-28 relative overflow-hidden border-t border-gray-900 bg-gradient-to-b from-black to-[#050505]">
        
        {/* Animated ambient blob */}
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#FF6B00]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Title */}
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/25 mb-4 uppercase">
              SECURE YOUR NODE &amp; CONTACT US
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-white mb-4">
              Ready to never miss a lead?
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans max-w-xl mx-auto text-gray-400">
              Automate call qualification, sync CRM data, and fill your calendar while you sleep. Chat with our live channels or request deployment.
            </p>
          </div>

          {/* Interactive Dual Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* LEFT CARD COLUMN: CHOOSE SCHEDULING INTERFACE */}
            <div className="lg:col-span-12 xl:col-span-7 lg:col-span-7 flex flex-col gap-6">
            
              <div className="rounded-3xl border border-gray-900 bg-[#0A0A0A]/40 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
                <span className="text-[10px] font-black uppercase text-[#FF6B00] tracking-widest block mb-4 text-center sm:text-left">
                  SELECT PREFERRED METHOD
                </span>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setCalendlyOpened(true)}
                    className={`flex-1 px-5 py-3 rounded-xl border text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      calendlyOpened 
                        ? 'bg-[#FF6B00]/10 border-[#FF6B00]/40 text-white'
                        : 'bg-[#0A0A0A] border-gray-900 text-gray-400 hover:border-gray-800'
                    }`}
                  >
                    <Calendar className="w-4 h-4 text-[#FF6B00]" /> Use Calendly Scheduler
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalendlyOpened(false)}
                    className={`flex-1 px-5 py-3 rounded-xl border text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      !calendlyOpened
                        ? 'bg-[#FF6B00]/10 border-[#FF6B00]/40 text-white'
                        : 'bg-[#0A0A0A] border-gray-900 text-gray-400 hover:border-gray-800'
                    }`}
                  >
                    📝 Submit Request Form
                  </button>
                </div>

            <AnimatePresence mode="wait">
              {calendlyOpened ? (
                <motion.div
                  key="calendly-mock-block"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-3xl border border-gray-900 bg-[#0A0A0A]/95 p-6 sm:p-8 text-left shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-[1.5px] bg-[#FF6B00]"></div>
                  
                  <div className="flex items-center justify-between border-b border-gray-900 pb-4 mb-4">
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Calendly Integration Interface</span>
                      <h4 className="text-sm font-extrabold text-white">Vaktra Booking Slot Selection</h4>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 font-mono font-bold uppercase">
                      Live Connection
                    </span>
                  </div>

                  <p className="text-xs text-gray-450 font-sans mb-6 leading-relaxed">
                    Select a convenient time from our Calendly directory to speak with our systems deployment engineer. We will sync up on your exact CRM format.
                  </p>

                  {/* Calendly simulator button link */}
                  <a
                    href="https://calendly.com/vaktraai"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-4 text-xs font-extrabold text-[#000000] hover:text-[#000000] bg-white rounded-xl flex items-center justify-center gap-2 hover:bg-gray-150 transition-all uppercase tracking-wider relative"
                  >
                    Open Live Calendly Link
                  </a>

                  <div className="text-center mt-4">
                    <span className="text-[10px] text-gray-600 font-mono">calendly.com/vaktraai</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="custom-form-block"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  {!bookingFinished ? (
                    <form
                      onSubmit={handleBookingSubmit}
                      className="rounded-3xl border border-gray-900 bg-[#0A0A0A]/95 p-6 sm:p-8 shadow-2xl text-left flex flex-col gap-4 relative"
                    >
                      <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-[#FF6B00]/5 rounded-full blur-xl pointer-events-none"></div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Your Full Name</label>
                          <input
                            type="text"
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            placeholder="Sarah Jenkins"
                            required
                            className="bg-black border border-gray-900 focus:border-[#FF6B00]/60 focus:outline-none rounded-xl py-3 px-4 text-xs text-white transition-all duration-200"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Business Email</label>
                          <input
                            type="email"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            placeholder="sarah@realestate.com"
                            required
                            className="bg-black border border-gray-900 focus:border-[#FF6B00]/60 focus:outline-none rounded-xl py-3 px-4 text-xs text-white transition-all duration-200"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Agency / Company</label>
                          <input
                            type="text"
                            value={formState.agency}
                            onChange={(e) => setFormState({ ...formState, agency: e.target.value })}
                            placeholder="Vaktra Elite Realty"
                            className="bg-black border border-gray-900 focus:border-[#FF6B00]/60 focus:outline-none rounded-xl py-3 px-4 text-xs text-white transition-all duration-200"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Contact Phone Number</label>
                          <input
                            type="tel"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="+1 (555) 019-2834"
                            required
                            className="bg-black border border-gray-900 focus:border-[#FF6B00]/60 focus:outline-none rounded-xl py-3 px-4 text-xs text-white transition-all duration-200"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Access Preference</label>
                        <select
                          value={formState.timeSlot}
                          onChange={(e) => setFormState({ ...formState, timeSlot: e.target.value })}
                          className="bg-black border border-gray-900 focus:border-[#FF6B00]/60 focus:outline-none rounded-xl py-3 px-4 text-xs text-white font-semibold transition-all"
                        >
                          <option>Deploy Inbound Node Line ASAP</option>
                          <option>Schedule Systems Architect Demo First</option>
                          <option>Ask a core Pricing Inquiry</option>
                        </select>
                      </div>

                      {errorMessage && (
                        <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 p-3 rounded-xl font-sans">
                          ⚠️ {errorMessage}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`py-3.5 text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-[#FF6B00] to-[#CC5500] hover:from-[#CC5500] hover:to-[#FF6B00] rounded-xl flex items-center justify-center gap-2 group transition-all duration-300 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <Send className="w-4 h-4 text-white" /> {isSubmitting ? 'Submitting Form...' : 'Request Deployment Slot'}
                      </button>
                    </form>
                  ) : (
                    <motion.div
                      key="finished-congratulations"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-3xl border border-green-500/25 bg-green-500/5 p-8 text-center flex flex-col items-center gap-6"
                    >
                      <div className="w-14 h-14 rounded-full bg-green-505/20 bg-green-500/10 border border-green-500/25 flex items-center justify-center text-green-400">
                        <ShieldCheck className="w-7 h-7" />
                      </div>

                      <div className="space-y-1.5 font-sans">
                        <h4 className="text-xl font-bold font-display text-white">Submission Successful!</h4>
                        <p className="text-sm text-[#FF6B00] font-semibold leading-relaxed max-w-sm mx-auto">
                          Thank you. Your deployment request has been received.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setBookingFinished(false);
                          setFormState({ name: '', email: '', phone: '', agency: '', timeSlot: 'Deploy Inbound Node Line ASAP' });
                        }}
                        className="text-2xs text-gray-500 font-bold uppercase hover:text-[#FF6B00] transition-colors block"
                      >
                        Submit another form inquiry
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
              </div>

            </div>

            {/* RIGHT COLUMN: CONTACT US MULTI-CHANNELS WITH VAKTRA BRANDING & INTERACTIVE WHATSAPP */}
            <div className="lg:col-span-12 xl:col-span-5 lg:col-span-5 flex flex-col gap-6">

              {/* VAKTRA EMBEDDED HIGH RESOLUTION FULL CIRCLE LOGO CARD */}
              <div className="rounded-3xl border border-gray-900 bg-[#0A0A0A]/70 backdrop-blur-md p-6 shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
                <span className="text-[10px] font-black uppercase text-[#FF6B00] tracking-widest block mb-4">
                  Official Vaktra AI Branding node
                </span>
                <Logo size={98} variant="full" className="w-full" />
              </div>

              {/* CONTACT CHANNELS CONTAINER (INSTAGRAM, LINKEDIN) */}
              <div className="rounded-3xl border border-gray-900 bg-[#0A0A0A]/40 backdrop-blur-md p-6 flex flex-col gap-5 shadow-2xl">
                
                <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-gray-900 pb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]"></span>
                    Contact Channels
                  </span>
                  <span className="text-[9px] text-[#FF6B00] font-mono leading-none">ACTIVE NODES</span>
                </h3>

                {/* Grid layout for LinkedIn and Instagram Badges */}
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* INSTAGRAM BADGE BOX LINK */}
                  <a
                    href="https://www.instagram.com/vaktraai/"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col gap-1.5 p-3.5 rounded-2xl bg-gradient-to-br from-purple-950/10 to-pink-950/10 border border-purple-900/20 hover:border-[#FF6B00]/40 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] shadow-md flex items-center justify-center shrink-0">
                        <InstagramIcon />
                      </div>
                      <span className="text-[8px] font-mono font-bold text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded capitalize font-semibold">
                        Official
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 block font-semibold leading-none">Instagram</span>
                      <span className="text-xs font-black text-white group-hover:text-[#FF6B00] transition-colors leading-none block mt-1">
                        @vaktraai
                      </span>
                    </div>
                  </a>

                  {/* LINKEDIN BADGE BOX LINK */}
                  <a
                    href="https://www.linkedin.com/in/vaktra-ai-b19842416"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col gap-1.5 p-3.5 rounded-2xl bg-gradient-to-br from-blue-950/10 to-sky-950/10 border border-blue-900/20 hover:border-[#FF6B00]/40 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2 rounded-xl bg-[#0077b5] shadow-md flex items-center justify-center shrink-0">
                        <LinkedinIcon />
                      </div>
                      <span className="text-[8px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded capitalize font-semibold">
                        LinkedIn
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 block font-semibold leading-none">LinkedIn</span>
                      <span className="text-xs font-black text-white group-hover:text-[#FF6B00] transition-colors leading-none block mt-1">
                        Vaktra AI
                      </span>
                    </div>
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
