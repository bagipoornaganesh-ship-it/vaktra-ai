import React, { useState, useEffect, useRef } from 'react';
import { SIMULATOR_SCENARIOS } from '../data';
import { Phone, PhoneOff, UserCheck, Calendar, Play, RotateCcw, Volume2, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CallSimulator() {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const scenario = SIMULATOR_SCENARIOS[selectedScenarioIdx];

  const [callState, setCallState] = useState<'idle' | 'ringing' | 'active' | 'success' | 'hanging-up'>('idle');
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [callHistory, setCallHistory] = useState<{ sender: 'ai' | 'user'; text: string; time: string }[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [qualificationStats, setQualificationStats] = useState({
    budget: 'Determining...',
    intent: 'Assessing...',
    timeline: 'Pending...',
    status: 'Inbound Call'
  });
  
  const [selectedDate, setSelectedDate] = useState<string>('Monday, June 15');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:00 AM');
  const [crmBooked, setCrmBooked] = useState(false);

  const historyEndRef = useRef<HTMLDivElement>(null);

  // Auto Scroll Chat
  useEffect(() => {
    if (historyEndRef.current) {
      historyEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [callHistory, callState]);

  // Handle dial trigger
  const handleStartCall = () => {
    setCallState('ringing');
    setCallHistory([]);
    setCurrentNodeId('start');
    setCrmBooked(false);
    setQualificationStats({
      budget: 'Determining...',
      intent: scenario.role === 'seller' ? 'Selling Interest' : 'Buying Interest',
      timeline: 'Pending...',
      status: 'Connecting...'
    });

    // Ring for 1.8 seconds then connect
    setTimeout(() => {
      setCallState('active');
      const startNode = scenario.dialogueTree['start'];
      setCallHistory([
        { sender: 'ai', text: startNode.agentText, time: getFormattedTime() }
      ]);
      setQualificationStats(prev => ({
        ...prev,
        status: 'Active Call / Assessing'
      }));
    }, 1800);
  };

  const getFormattedTime = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  // Handle user response
  const handleResponse = (option: { text: string; nextId: string; qualifies?: boolean; timeline?: string; budget?: string; requiresBooking?: boolean }) => {
    // 1. Add user message
    setCallHistory(prev => [
      ...prev,
      { sender: 'user', text: option.text, time: getFormattedTime() }
    ]);

    // 2. Compute live qualification telemetry
    const nextNodeId = option.nextId;
    const nextNode = scenario.dialogueTree[nextNodeId];

    // Simulate extraction telemetry
    let updatedBudget = qualificationStats.budget;
    let updatedTimeline = qualificationStats.timeline;

    if (option.text.includes('$')) {
      const match = option.text.match(/\$[0-9\.]+(?:\s|Million|k|K)?/);
      if (match) updatedBudget = match[0];
    } else if (nextNodeId === 'urgent-sell') {
      updatedTimeline = 'Immediate (< 30 days)';
    } else if (nextNodeId === 'passive-sell') {
      updatedTimeline = 'Future (6-12 months)';
    }

    if (nextNodeId.includes('qualified') || nextNodeId.includes('lead')) {
      setQualificationStats(prev => ({
        ...prev,
        budget: updatedBudget !== 'Determining...' ? updatedBudget : '$650,000+',
        timeline: updatedTimeline !== 'Pending...' ? updatedTimeline : 'ASAP',
        status: 'QUALIFIED LEAD'
      }));
    } else {
      setQualificationStats(prev => ({
        ...prev,
        budget: updatedBudget,
        timeline: updatedTimeline
      }));
    }

    // 3. Queue AI responding with tiny lag to simulate voice processing
    setCurrentNodeId(nextNodeId);
    
    setTimeout(() => {
      if (nextNode) {
        setCallHistory(prev => [
          ...prev,
          { sender: 'ai', text: nextNode.agentText, time: getFormattedTime() }
        ]);

        if (nextNode.isEnd) {
          setQualificationStats(prev => ({
            ...prev,
            status: nextNodeId.includes('qualified') || nextNodeId.includes('lead') ? 'VERIFIED LEAD - CRM SYNCED' : 'PASSIVE FOLLOW-UP'
          }));
        }
      }
    }, 800);
  };

  const handleEndCall = () => {
    setCallState('hanging-up');
    setTimeout(() => {
      setCallState('idle');
    }, 1000);
  };

  const handleBookCRMAppointment = () => {
    setCrmBooked(true);
    setCallHistory(prev => [
      ...prev,
      { sender: 'user', text: `📅 Appointment booked for ${selectedDate} at ${selectedTimeSlot}`, time: getFormattedTime() },
      { sender: 'ai', text: `Confirmed! I've automatically written the meeting ticket details to your calendar!`, time: getFormattedTime() }
    ]);
  };

  const currentDialogueNode = scenario.dialogueTree[currentNodeId];

  return (
    <div id="simulator" className="py-24 bg-[#000000] border-t border-b border-gray-900 relative overflow-hidden">
      
      {/* Absolute elements */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-[#FF6B00]/5 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-[#CC5500]/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/25 mb-4 uppercase">
            <Volume2 className="w-3.5 h-3.5" /> INTERACTIVE PLAYGROUND
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-white mb-4">
            Test Drive Our AI Voice Agent
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm sm:text-base max-w-xl mx-auto">
            Experience how Vaktra AI answers calls, extracts client attributes, and schedules appointments in real-time. Select a caller profile to initiate simulation.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left panel: Scenario Selection and Live CRM Logger */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Scenarios Selection Cards */}
            <div className="rounded-3xl bg-[#0A0A0A] border border-gray-900 p-6 flex flex-col gap-4 shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
              <h3 className="text-base sm:text-lg font-bold font-display text-white border-b border-gray-900 pb-3 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]"></span>
                Select Caller Profile
              </h3>
              
              <div className="space-y-3">
                {SIMULATOR_SCENARIOS.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (callState === 'idle') {
                        setSelectedScenarioIdx(idx);
                        setCrmBooked(false);
                      }
                    }}
                    disabled={callState !== 'idle'}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex flex-col gap-1 ${
                      callState !== 'idle' ? 'opacity-40 cursor-not-allowed' : ''
                    } ${
                      selectedScenarioIdx === idx
                        ? 'bg-[#FF6B00]/10 border-[#FF6B00]/40 shadow-sm'
                        : 'bg-[#000000] border-gray-900 hover:bg-[#0F0F0F] hover:border-gray-800'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="font-extrabold text-sm sm:text-base text-white">{item.clientName}</span>
                      <span className={`text-[9px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full ${
                        item.role === 'seller' ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-500/15 text-orange-300'
                      }`}>
                        {item.role === 'seller' ? 'Home Seller' : 'Home Buyer'}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#FF6B00] italic">{item.scenarioTitle}</span>
                    <p className="text-xs text-gray-400 mt-1.5 leading-snug font-sans">{item.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Live Real-Time CRM Extractor Logs */}
            <div className="rounded-3xl bg-[#0A0A0A] border border-gray-900 p-6 flex-1 flex flex-col gap-4 shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
              <h3 className="text-base sm:text-lg font-bold font-display text-white border-b border-gray-900 pb-3 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-green-500" />
                  Live CRM Telemetry
                </span>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-mono uppercase tracking-wide flex items-center gap-1.5 ${
                  qualificationStats.status.includes('QUALIFIED') || qualificationStats.status.includes('VERIFIED')
                    ? 'bg-green-500/10 text-green-400'
                    : qualificationStats.status.includes('Connecting')
                    ? 'bg-yellow-500/10 text-yellow-400 animate-pulse'
                    : 'bg-gray-950 text-gray-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    qualificationStats.status.includes('QUALIFIED') || qualificationStats.status.includes('VERIFIED')
                      ? 'bg-green-400'
                      : qualificationStats.status.includes('Connecting') || qualificationStats.status.includes('Active')
                      ? 'bg-yellow-450 animate-pulse bg-yellow-400'
                      : 'bg-gray-400'
                  }`}></span>
                  {qualificationStats.status}
                </span>
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#000000] border border-gray-900 p-3 rounded-xl">
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-wider block">Est. Budget</span>
                  <span className="text-xs sm:text-sm font-bold text-white truncate block mt-0.5">
                    {qualificationStats.budget}
                  </span>
                </div>
                <div className="bg-[#000000] border border-gray-900 p-3 rounded-xl">
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-wider block">Intent Type</span>
                  <span className="text-xs sm:text-sm font-bold text-white truncate block mt-0.5 font-sans">
                    {qualificationStats.intent}
                  </span>
                </div>
                <div className="bg-[#000000] border border-gray-900 p-3 rounded-xl">
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-wider block">Timeline</span>
                  <span className="text-xs sm:text-sm font-bold text-white truncate block mt-0.5 font-sans">
                    {qualificationStats.timeline}
                  </span>
                </div>
              </div>

              {/* CRM Agent Booking Prompt */}
              <div className="flex-1 border border-gray-900 bg-[#000]/30 rounded-2xl p-4 flex flex-col justify-center items-center text-center relative overflow-hidden min-h-[140px]">
                <AnimatePresence mode="wait">
                  {callState === 'active' && currentDialogueNode?.requiresBooking && !crmBooked ? (
                    <motion.div
                      key="calendar-select"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="w-full flex flex-col gap-3"
                    >
                      <div className="flex items-center gap-1.5 justify-center text-xs font-black text-[#FF6B00] uppercase tracking-widest leading-none">
                        <Calendar className="w-4 h-4" /> Choose CRM Slot
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-2xs">
                        <select
                          className="bg-black border border-gray-950 rounded-lg py-1.5 px-2 text-gray-300 focus:outline-none focus:border-[#FF6B00] font-semibold"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                        >
                          <option>Monday, June 15</option>
                          <option>Tuesday, June 16</option>
                          <option>Wednesday, June 17</option>
                        </select>
                        <select
                          className="bg-black border border-gray-950 rounded-lg py-1.5 px-2 text-gray-300 focus:outline-none focus:border-[#FF6B00] font-semibold"
                          value={selectedTimeSlot}
                          onChange={(e) => setSelectedTimeSlot(e.target.value)}
                        >
                          <option>10:00 AM</option>
                          <option>11:00 AM</option>
                          <option>2:00 PM</option>
                          <option>4:30 PM</option>
                        </select>
                      </div>
                      <button
                        onClick={handleBookCRMAppointment}
                        className="py-2 text-xs text-center font-bold text-white bg-[#FF6B00] hover:bg-[#CC5500] rounded-lg duration-150 shadow-sm uppercase tracking-wider"
                      >
                        Confirm Slot & Sync CRM
                      </button>
                    </motion.div>
                  ) : crmBooked ? (
                    <motion.div
                      key="calendar-success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-2"
                    >
                      <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                        <Check className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-white">APPOINTMENT SECURED</span>
                      <span className="text-[10px] text-gray-400">
                        Synchronized with Specialist for {selectedDate} at {selectedTimeSlot}
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="waiting-prompt"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-gray-500 flex flex-col items-center gap-2"
                    >
                      <ShieldAlert className="w-6 h-6 text-gray-700" />
                      <span className="font-sans">Pending lead qualification to secure CRM booking.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Visual mesh overlay */}
                <div className="absolute inset-0 bg-black/40 pointer-events-none -z-10 grid-bg opacity-30"></div>
              </div>
            </div>

          </div>

          {/* Right panel: Glassmorphism Phone caller emulator */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center">
            <div className="relative w-full max-w-[420px] rounded-[44px] bg-[#0A0A0A] border-4 border-gray-900 p-4 shadow-[0_25px_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col h-[600px] glow-orange">
              
              {/* Inner Notch Area */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-5 bg-[#141414] rounded-full z-20 flex justify-center items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-black/60 mr-12 border border-gray-800"></div>
                <div className="w-4 h-1 bg-black/80 rounded-full"></div>
              </div>

              {/* Active Display Screen container */}
              <div className="relative flex-1 rounded-[32px] bg-[#000] overflow-hidden flex flex-col border border-gray-950">
                
                {/* Header status bar */}
                <div className="h-8 pt-3.5 px-6 flex justify-between items-center text-[10px] text-gray-500 font-mono font-bold z-10 select-none">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <span>5G LTE</span>
                    <div className="w-4.5 h-2 rounded-sm border border-gray-600 bg-gray-500 p-0.5"></div>
                  </div>
                </div>

                {/* Call views */}
                {callState === 'idle' && (
                  <div className="flex-1 flex flex-col justify-between p-6 pb-8 items-center text-center z-10">
                    <div className="pt-10">
                      <div className="w-14 h-14 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-4 mx-auto text-[#FF6B00]">
                        <Volume2 className="w-7 h-7" />
                      </div>
                      <h4 className="text-xl font-black font-display text-white">Call Vaktra AI Agent</h4>
                      <p className="text-xs text-gray-500 mt-2 max-w-xs font-sans leading-relaxed">
                        Simulate a real-time phone call acting as <span className="font-extrabold text-[#FF6B00]">{scenario.clientName}</span> to experience Vaktra's dialogue workflow.
                      </p>
                    </div>

                    {/* Simulation parameters status desk */}
                    <div className="w-full bg-[#050505] border border-gray-950 rounded-2xl p-4 text-left flex flex-col gap-2">
                      <div className="flex justify-between items-center border-b border-gray-950 pb-2">
                        <span className="text-[9px] uppercase font-bold text-gray-400">Vaktra Express Node</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#FF6B00]/10 text-[#FF6B00] font-mono font-bold">NODE v4.5</span>
                      </div>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="text-gray-400">Inbound Scenario</span>
                        <span className="text-white font-bold capitalize">{scenario.role} Dialog</span>
                      </div>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="text-gray-400">Core Engine</span>
                        <span className="text-white font-bold">Auto-Qualify Call</span>
                      </div>
                    </div>

                    <button
                      onClick={handleStartCall}
                      className="w-full py-4 text-xs font-black uppercase text-white bg-gradient-to-r from-[#FF6B00] to-[#CC5500] hover:from-[#CC5500] hover:to-[#FF6B00] active:scale-95 transition-all rounded-2xl flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(255,107,0,0.3)] animate-pulse"
                    >
                      <Play className="w-4 h-4 fill-white" /> Start Simulated Call
                    </button>
                  </div>
                )}

                {callState === 'ringing' && (
                  <div className="flex-1 flex flex-col justify-between p-6 pb-12 items-center text-center z-10">
                    <div className="pt-16 flex flex-col items-center">
                      <div className="relative mb-6">
                        <div className="absolute -inset-4 rounded-full bg-[#FF6B00]/20 animate-ping"></div>
                        <div className="absolute -inset-10 rounded-full bg-[#FF6B00]/10 animate-ping delay-300"></div>
                        <div className="w-20 h-20 rounded-full bg-[#0F0F0F] border border-[#FF6B00]/40 flex items-center justify-center text-[#FF6B00]">
                          <Phone className="w-8 h-8 animate-pulse" />
                        </div>
                      </div>
                      <h4 className="text-xl font-black font-display text-white">Vaktra Switchboard</h4>
                      <p className="text-xs text-[#FF6B00] mt-1.5 font-bold uppercase tracking-widest animate-pulse">
                        Ringing...
                      </p>
                    </div>

                    <div className="text-xs text-gray-500 italic max-w-[240px] font-sans">
                      "Connecting caller to acoustic real estate voice node..."
                    </div>

                    <button
                      onClick={handleEndCall}
                      className="w-14 h-14 rounded-full bg-red-650/90 bg-red-600 hover:bg-red-500 active:scale-95 transition-all text-white flex items-center justify-center shadow-lg"
                      aria-label="Hang up"
                    >
                      <PhoneOff className="w-6 h-6" />
                    </button>
                  </div>
                )}

                {callState === 'active' && (
                  <div className="flex-1 flex flex-col justify-between pt-2 pb-6 z-10 max-h-[550px]">
                    
                    {/* Live Voice Active Header */}
                    <div className="px-5 border-b border-gray-950 pb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                        <span className="text-xs font-bold text-white font-display">Vaktra Agency Line</span>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest">Live Transcript</span>
                    </div>

                    {/* Chat History Flow (Middle Scroll) */}
                    <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 scrollbar-thin">
                      {callHistory.map((item, idx) => (
                        <div
                          key={idx}
                          className={`flex flex-col max-w-[85%] ${
                            item.sender === 'ai' ? 'mr-auto items-start' : 'ml-auto items-end'
                          }`}
                        >
                          <div className={`p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                            item.sender === 'ai' 
                              ? 'bg-[#0F0F0F] border border-gray-900 text-gray-100 text-left rounded-tl-sm' 
                              : 'bg-gradient-to-r from-[#FF6B00] to-[#CC5500] text-white text-left rounded-tr-sm font-semibold'
                          }`}>
                            <p>{item.text}</p>
                          </div>
                          <span className="text-[9px] text-gray-600 mt-1 font-mono">{item.time}</span>
                        </div>
                      ))}
                      <div ref={historyEndRef} />
                    </div>

                    {/* Simulated Voice Waveform with glowing orange bars */}
                    <div className="my-2 h-9 flex items-center justify-center gap-1 px-6 border-b border-t border-gray-950 bg-black/40">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((bar) => (
                        <div
                          key={bar}
                          className="wave-bar w-1 bg-gradient-to-t from-[#FF6B00] to-[#CC5500] rounded-full origin-center"
                          style={{
                            height: `${3 + Math.random() * 25}px`
                          }}
                        ></div>
                      ))}
                    </div>

                    {/* Dynamic Response selections */}
                    <div className="px-4">
                      {currentDialogueNode && !currentDialogueNode.isEnd ? (
                        <div className="flex flex-col gap-2">
                          <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block text-center mb-1">
                            Choose Caller Response
                          </span>
                          {currentDialogueNode.options.map((option, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleResponse(option)}
                              className="w-full p-2.5 rounded-xl border border-gray-900 text-left bg-[#0A0A0A] hover:bg-[#121212] hover:border-[#FF6B00]/40 text-xs text-gray-200 transition-all font-semibold leading-relaxed truncate"
                            >
                              👉 {option.text}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2 pt-2">
                          <div className="text-center py-2 px-3 rounded-xl bg-green-950/20 border border-green-500/20">
                            <span className="text-xs text-green-400 font-bold flex items-center justify-center gap-1 uppercase tracking-wider">
                              <Sparkles className="w-3.5 h-3.5" /> Dialogue Completed
                            </span>
                          </div>
                          <button
                            onClick={handleStartCall}
                            className="w-full py-2.5 bg-[#0A0A0A] border border-gray-900 text-white font-bold hover:bg-[#121212] hover:border-[#FF6B00]/20 text-xs rounded-xl flex items-center justify-center gap-2 uppercase tracking-wide duration-200"
                          >
                            <RotateCcw className="w-3.5 h-3.5 text-[#FF6B00]" /> Restart Simulation
                          </button>
                        </div>
                      )}

                      <button
                        onClick={handleEndCall}
                        className="mt-4 w-full py-2 bg-red-950/20 border border-red-500/20 text-red-400 hover:bg-red-955 hover:bg-red-950/50 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 uppercase tracking-wider transition-colors duration-200"
                      >
                        <PhoneOff className="w-3.5 h-3.5" /> Hang up Line
                      </button>
                    </div>

                  </div>
                )}

                {callState === 'hanging-up' && (
                  <div className="flex-1 flex flex-col justify-center items-center text-center z-10 p-6">
                    <div className="w-14 h-14 rounded-full bg-red-950/30 border border-red-500/20 flex items-center justify-center text-red-500 mb-4 animate-pulse">
                      <PhoneOff className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white uppercase tracking-wider">Call Disconnecting</h4>
                    <p className="text-xs text-gray-500 mt-1 font-sans">Logging session and syncing trace notes...</p>
                  </div>
                )}

                {/* screen decorations */}
                <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none -z-10"></div>
                <div className="absolute bottom-[-150px] right-[-150px] w-[300px] h-[300px] bg-[#FF6B00]/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
