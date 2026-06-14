import { FeatureItem, ValuePropItem, SimulatorScenario } from './types';

export const FEATURE_LIST: FeatureItem[] = [
  {
    id: 'after-hours',
    title: 'Answers After Hours',
    description: 'Never let another late-night caller slide to voicemail. Our AI answers instantly at 2 AM or during hectic weekends with absolute focus and clarity.',
    icon: 'Moon'
  },
  {
    id: 'qualifies-lead',
    title: 'Qualifies Every Lead',
    description: 'Vets purchase intent, budget range, target areas, and pre-approval status systematically before your sales reps ever lift a finger.',
    icon: 'ShieldCheck'
  },
  {
    id: 'instant-notify',
    title: 'Instant Agent Notification',
    description: 'Pushes detailed text transcripts and qualification tags straight into your CRM or phone inbox the moment the call ends.',
    icon: 'Zap'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Lead calls your number',
    description: 'Prospects dial your designated tracking number. The Vaktra AI core system intercept-answers in less than one second, eliminating all ring lag.'
  },
  {
    stepNumber: '02',
    title: 'AI qualifies them instantly',
    description: 'Through an organic, continuous acoustic dialogue, Vaktra AI extracts buying or listing motivations, timeframe parameters, and financial ranges.'
  },
  {
    stepNumber: '03',
    title: 'You receive lead summary',
    description: 'The moment the prospect hangs up, Vaktra dispatches the qualified profile metadata, calendar appointment slots, and audio links straight to your CRM.'
  }
];

export const STAT_LIST = [
  {
    id: 'stat-available',
    value: '24/7',
    label: 'Always Available',
    desc: 'Unwavering operations through sleep, holidays, and heavy call congestion peaks.'
  },
  {
    id: 'stat-speed',
    value: '< 3s',
    label: 'Response Speed',
    desc: 'Faster connection rate than humanly possible, preventing lead drop-off on rings.'
  },
  {
    id: 'stat-missed',
    value: '0',
    label: 'Zero Missed Leads',
    desc: 'Total coverage of your marketing pipeline with parallel-answering capability.'
  }
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'scenario-1',
    role: 'seller',
    clientName: 'Sarah Jenkins',
    scenarioTitle: 'Relocating Seller',
    description: 'Sarah is thinking of listing her 3-bed family home soon due to a corporate relocation.',
    initialMessage: 'Thanks for calling Vaktra Estates! My name is Vaktra AI. I see you were interested in valuation or selling your property. How can I help you today?',
    dialogueTree: {
      start: {
        agentText: "Hi! Thanks for calling Vaktra Estates. I see you're interested in listing a property. Are you looking to buy or sell, and how soon are you hoping to make this move?",
        options: [
          { text: "I need to sell my house in the next 30 days due to job relocation.", nextId: "urgent-sell" },
          { text: "I'm just exploring options for selling in the next 6-12 months.", nextId: "passive-sell" },
          { text: "Actually, I am looking to buy, not sell.", nextId: "buy-switch" }
        ]
      },
      "urgent-sell": {
        agentText: "Relocating is exciting but can feel rushed! To make sure we match you with the best agent, what type of property is this (e.g., single-family home or condo) and roughly what price range are you aiming for?",
        options: [
          { text: "It's a single-family 3-bed home. I hope to get around $650k.", nextId: "seller-finance" },
          { text: "It's a luxury condo downtown, hoping for over $1.2 Million.", nextId: "seller-finance" },
          { text: "I'm not sure of the value, probably around $400k.", nextId: "seller-finance" }
        ]
      },
      "passive-sell": {
        agentText: "Taking time to plan is smart. To help us establish a valuation trend for your property over the coming months, what's your estimated budget or asking target, and the location?",
        options: [
          { text: "It's in the suburbs, around $550,000.", nextId: "seller-future" },
          { text: "It's a rural property, estimated at $350,000.", nextId: "seller-future" }
        ]
      },
      "buy-switch": {
        agentText: "My apologies! Let's get you set up on the buying side instead. Do you have a location in mind, and are you currently pre-approved for a mortgage?",
        options: [
          { text: "Yes, I am pre-approved for up to $800,000, looking in Bellevue.", nextId: "buyer-preapproved" },
          { text: "No, I haven't talked to a bank about pre-approval yet.", nextId: "buyer-needs-bank" }
        ]
      },
      "seller-finance": {
        agentText: "Excellent, that gives us the perfect context! Based on your timeline, we want to set up an on-site evaluation with our senior listing agent to walk you through our fast-track selling plan. Would tomorrow afternoon work for a quick 12-minute virtual meeting?",
        options: [
          { text: "Yes, tomorrow afternoon sounds perfect, let's schedule.", nextId: "seller-qualified", requiresBooking: true },
          { text: "Can you send me an email with more info first?", nextId: "seller-passive-email" }
        ]
      },
      "seller-future": {
        agentText: "That's great. Over the next few months, we track market comps for your area. I'd love to organize a brief custom valuation strategy call with our area expert. Do you have some time this week to get aligned?",
        options: [
          { text: "Sure, let's do a fast alignment call next Wednesday.", nextId: "seller-qualified", requiresBooking: true },
          { text: "At this stage, just email me some brochures.", nextId: "seller-passive-email" }
        ]
      },
      "seller-qualified": {
        agentText: "Fantastic! I've automatically reserved this spot on our listing specialist's calendar. You will receive an SMS and Calendar invite momentarily. Vaktra AI has successfully categorized you as a VIP Seller prospect!",
        options: [
          { text: "Wow, that was incredibly fast and easy. Thanks!", nextId: "completed" },
          { text: "Start over with a different scenario.", nextId: "start" }
        ],
        isEnd: true,
        requiresBooking: true
      },
      "seller-passive-email": {
        agentText: "Absolutely! I have generated your contact token and dispatched our guide to your inbox. Let us know if you'd like a call anytime. Vaktra AI out!",
        options: [
          { text: "Great, thanks!", nextId: "completed" },
          { text: "Let's try again.", nextId: "start" }
        ],
        isEnd: true
      },
      "buyer-preapproved": {
        agentText: "Pre-approved up to $800,000 in Bellevue gets you some gorgeous options! I see two active listings that match perfectly. Let's schedule a Zoom walkthrough with our buyer specialist tomorrow. What time works?",
        options: [
          { text: "Tomorrow at 2:00 PM is perfect, count me in.", nextId: "buyer-qualified", requiresBooking: true },
          { text: "Let me check my calendar and call back.", nextId: "buyer-passive-callback" }
        ]
      },
      "buyer-needs-bank": {
        agentText: "We can easily helper with that! We partner with highly responsive local lenders who can secure pre-approvals in under 4 hours. Let's schedule a brief call so we can bundle that with some property selections. Does Wednesday at 10 AM work?",
        options: [
          { text: "Yes, that sounds helpful. Let's schedule.", nextId: "buyer-qualified", requiresBooking: true },
          { text: "No, I will get pre-approved on my own first.", nextId: "buyer-passive-callback" }
        ]
      },
      "buyer-qualified": {
        agentText: "Awesome! Your consultation slot is locked in. Our Bellevue representative will have credit options and home profiles prepared for you. Vaktra AI has logged this as a high-intent qualified buyer lead!",
        options: [
          { text: "Amazing automation. Done!", nextId: "completed" },
          { text: "Try another scenario", nextId: "start" }
        ],
        isEnd: true,
        requiresBooking: true
      },
      "buyer-passive-callback": {
        agentText: "No worries! I have saved your details. Simply reply to our text validation when you are ready to book. Thank you for choosing Vaktra!",
        options: [
          { text: "Thank you!", nextId: "completed" },
          { text: "Try Seller scenario.", nextId: "start" }
        ],
        isEnd: true
      },
      completed: {
        agentText: "Thank you for experiencing Vaktra AI. Our agents qualify, categorize, and schedule appointments instantly—saving real estate teams dozens of hours of manual labor every week.",
        options: [
          { text: "Restart Simulation", nextId: "start" }
        ],
        isEnd: true
      }
    }
  },
  {
    id: 'scenario-2',
    role: 'buyer',
    clientName: 'Michael Chen',
    scenarioTitle: 'Active Homebuyer',
    description: 'Michael is a pre-approved buyer hunting for a suburban 4-bed house with a budget of $850k.',
    initialMessage: 'Welcome to Vaktra Realty Agent. How can I help on your home-buying journey today?',
    dialogueTree: {
      flex: {
        agentText: "Hello! Thank you for dialing Vaktra Realty. Are you hoping to discover buying options in our listings, list your own home, or query about interest rates?",
        options: [
          { text: "I'm looking to buy a 4-bedroom house inside Redmond or Bellevue.", nextId: "buyer-suburbs" },
          { text: "I'm looking for an investment property to lease out.", nextId: "buyer-investment" }
        ]
      },
      start: {
        agentText: "Hello! Thank you for dialing Vaktra Realty. Are you hoping to discover buying options in our listings, list your own home, or query about interest rates?",
        options: [
          { text: "I'm looking to buy a 4-bedroom house inside Redmond.", nextId: "buyer-suburbs" },
          { text: "I'm looking for a premium investment property.", nextId: "buyer-investment" },
          { text: "I'm actually looking to sell my duplex.", nextId: "duplex-sell" }
        ]
      },
      "buyer-suburbs": {
        agentText: "Suburban homes are highly sought after right now! To narrow down our hot listings, do you have a mortgage pre-approval prepared, and if so, what is your budget target?",
        options: [
          { text: "Yes, pre-approved up to $850,000.", nextId: "buyer-qualified-lead" },
          { text: "Yes, pre-approved up to $500,000.", nextId: "buyer-qualified-lead" },
          { text: "No pre-approval yet, I am currently shopping around.", nextId: "buyer-unapproved" }
        ]
      },
      "buyer-investment": {
        agentText: "Excellent. High-yield multi-family houses or corporate lease condos perform fantastic around here. Do you have a liquid down-payment prepared?",
        options: [
          { text: "Yes, doing a exchange or investment above $900k.", nextId: "buyer-qualified-lead" },
          { text: "No, I am still securing funding partners.", nextId: "buyer-unapproved" }
        ]
      },
      "duplex-sell": {
        agentText: "A duplex! That represents a very hot multi-family asset. We specialize in tax exchanges or straight-liquidation listings. Do you occupy the duplex, or is it fully leased out?",
        options: [
          { text: "It's fully leased out with paying tenants.", nextId: "duplex-leased" },
          { text: "One unit is vacant, the other is occupied.", nextId: "duplex-leased" }
        ]
      },
      "buyer-qualified-lead": {
        agentText: "Perfect! You fit the exact profile for three premium off-market suburban homes we have listing access to. I want to match you directly with our senior acquisition strategist. Can I schedule a private Zoom walkthrough at 4:30 PM tomorrow?",
        options: [
          { text: "Yes, that works perfectly. Book that in!", nextId: "completed-qualified", requiresBooking: true },
          { text: "I would prefer text or email updates instead.", nextId: "completed-passive" }
        ]
      },
      "buyer-unapproved": {
        agentText: "No worries! Having a solid local mortgage pre-approval is the superpower of buying houses in this competitive market. We collaborate with in-house brokers who can fast-track this. Let's schedule a 5-minute pre-approval guide today?",
        options: [
          { text: "Sure, let's schedule a call with your broker.", nextId: "completed-qualified", requiresBooking: true },
          { text: "No, I will handle the mortgage first.", nextId: "completed-passive" }
        ]
      },
      "duplex-leased": {
        agentText: "Understood. Leased units are highly attractive to local cash-flow investors. I want to set up an appraisal session with our commercial assets manager tomorrow. Would 11:00 AM work?",
        options: [
          { text: "Yes, please list that appraisal meeting.", nextId: "completed-qualified", requiresBooking: true },
          { text: "No, please just email me a quick market comps report first.", nextId: "completed-passive" }
        ]
      },
      "completed-qualified": {
        agentText: "Outstanding! Your calendar invitation is sent. Vaktra has successfully classified you as an Active Qualified Partner! Our specialist will meet you at the requested hour.",
        options: [
          { text: "Wow, incredibly efficient. Thanks!", nextId: "completed" },
          { text: "Try another scenario", nextId: "start" }
        ],
        isEnd: true,
        requiresBooking: true
      },
      "completed-passive": {
        agentText: "Understood! I've registered your preferences and queued our latest brochure to your details. Have an amazing week! Vaktra AI out.",
        options: [
          { text: "Thank you!", nextId: "completed" },
          { text: "Try again", nextId: "start" }
        ],
        isEnd: true
      },
      completed: {
        agentText: "Thank you for experiencing Vaktra AI. Our agents qualify, categorize, and schedule appointments instantly—saving real estate teams dozens of hours of manual labor every week.",
        options: [
          { text: "Restart Simulation", nextId: "start" }
        ],
        isEnd: true
      }
    }
  }
];
