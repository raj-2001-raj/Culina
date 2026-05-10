export type Language = 'en' | 'it' | 'fr' | 'es' | 'de' | 'pt';

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
];

export interface Translations {
  nav: {
    features: string;
    howItWorks: string;
    wearable: string;
    kitchenSetup: string;
    smartOrder: string;
    dashboard: string;
    joinWaitlist: string;
  };
  hero: {
    badge: string;
    headline1: string;
    headline2: string;
    headlineAccent: string;
    subheadline: string;
    joinWaitlist: string;
    seeHowItWorks: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    stat4Label: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5: string;
  };
  waitlist: {
    title: string;
    titleAccent: string;
    subtitle: string;
    step: string;
    of: string;
    q1: { question: string; options: string[] };
    q2: { question: string; options: string[] };
    q3: { question: string; options: string[] };
    q4: { question: string; options: string[] };
    emailStep: {
      title: string;
      placeholder: string;
      submit: string;
      privacy: string;
    };
    success: {
      title: string;
      message: string;
      position: string;
    };
  };
  footer: {
    tagline: string;
    product: string;
    company: string;
    legal: string;
    copyright: string;
    madeWith: string;
    productLinks: string[];
    companyLinks: string[];
    legalLinks: string[];
  };
  sections: {
    features: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      cards: Array<{ title: string; description: string; tag: string }>;
    };
    howItWorks: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      stepLabel: string;
      steps: Array<{ title: string; description: string; features: string[] }>;
    };
    productDemo: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      tabs: string[];
      aiActive: string;
      useTheseFirst: string;
      tonightsAIPick: string;
      startCookingGuide: string;
      weeklyBudget: string;
      underBudget: string;
      groceries: string;
      diningOut: string;
      delivery: string;
      itemsTracked: string;
      expiringSoon: string;
      moneySaved: string;
      wastePrevention: string;
    };
    wearable: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      connected: string;
      connectBtn: string;
      howItWorksTitle: string;
      howItWorksSteps: string[];
      weeklyActivity: string;
      thisWeek: string;
      caloriesBurned: string;
      stepsLabel: string;
      liveAdaptations: string;
      todaySummary: string;
      allAdjusted: string;
      privacyTitle: string;
      privacyText: string;
    };
    kitchenSetup: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      setupSteps: Array<{ title: string; desc: string }>;
      doYouHaveCamera: string;
      cameraSubtitle: string;
      useExisting: string;
      useExistingDesc: string;
      buyPartner: string;
      buyPartnerDesc: string;
      back: string;
      nextStep: string;
      joinWaitlist: string;
      readyTitle: string;
      readySubtitle: string;
    };
    smartOrder: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      savedThisMonth: string;
      deliveryCost: string;
      priceComparisons: string;
      nextDelivery: string;
      priorityCategories: Array<{ label: string; desc: string }>;
      optimizationRules: string[];
      savingsTitle: string;
      totalSaved: string;
    };
    downloadApp: {
      badge: string;
      heading: string;
      headingAccent: string;
      subheading: string;
      comingSoon: string;
      androidTitle: string;
      androidDesc: string;
      iosTitle: string;
      iosDesc: string;
      notifyMe: string;
      features: string[];
      apkNote: string;
    };
  };
}

const en: Translations = {
  nav: {
    features: 'Features',
    howItWorks: 'How It Works',
    wearable: 'Wearable',
    kitchenSetup: 'Kitchen Setup',
    smartOrder: 'Smart Order',
    dashboard: 'Dashboard',
    joinWaitlist: 'Join Waitlist',
  },
  hero: {
    badge: 'AI-Powered Kitchen Intelligence — Cameras + Smartwatch + AI',
    headline1: 'Your kitchen',
    headline2: 'runs itself.',
    headlineAccent: 'You just eat.',
    subheadline:
      'Culina puts cameras in your fridge & pantry to see every item you have. It connects to your smartwatch to know how active you are. Then AI plans meals, tracks nutrition, and orders groceries — all automatically.',
    joinWaitlist: "Join the Waitlist — It's Free",
    seeHowItWorks: 'See How It Works',
    stat1Label: 'Less Food Waste',
    stat2Label: 'Saved per Week',
    stat3Label: 'Monthly Savings',
    stat4Label: 'Health Sync',
    step1: 'Cameras see\nyour food',
    step2: 'Watch tracks\nyour health',
    step3: 'AI plans\nyour meals',
    step4: 'You cook\n& enjoy',
    step5: "Auto-orders\nwhat's needed",
  },
  waitlist: {
    title: 'Join the',
    titleAccent: 'Culina Waitlist',
    subtitle:
      'Be among the first to experience the autonomous kitchen. Early members get 3 months of Premium free + priority access.',
    step: 'Step',
    of: 'of',
    q1: {
    question: "When managing meals at home, which step takes up the most of your mental energy?",
    options: [
        "Figuring out what recipes to make",
        "Keeping track of what's already in the fridge",
        "The actual grocery shopping & ordering",
        "Balancing dietary needs/health goals"
    ]
},
    q2: {
    question: "If you could magically improve one thing about your household's food habits, what would it be?",
    options: [
        "Cutting down on spoiled/wasted food",
        "Significantly reducing our monthly grocery bill",
        "Consistently hitting our fitness/nutrition goals",
        "Getting back hours of free time every week"
    ]
},
    q3: {
    question: "To make meals easier during a busy week, which of these do you currently spend money on?",
    options: [
        "Takeout & Delivery (UberEats, Deliveroo, etc.)",
        "Meal kit subscriptions (HelloFresh, etc.)",
        "Premium pre-made meals",
        "I don't — I just cook whatever I can find"
    ]
},
    q4: {
    question: "Which 'Smart Kitchen' capability would make you instantly download the Culina app?",
    options: [
        "Auto-generates recipes for expiring ingredients",
        "Automatically orders groceries at the lowest prices",
        "Tracks exact macros/calories and plans my week",
        "Warns me before I buy something I already have"
    ]
},
    emailStep: {
      title: "Almost there! What's your email?",
      placeholder: 'Your email address',
      submit: 'Join the Waitlist',
      privacy: "No spam, ever. We'll only email you about Culina launches.",
    },
    success: {
      title: "You're In! 🎉",
      message:
        "Welcome to the Culina family. We'll reach out as soon as early access is ready. You'll get 3 months Premium free as an early adopter.",
      position: 'on the waitlist',
    },
  },
  footer: {
    tagline:
      "The world's first autonomous Kitchen Intelligence Platform. Stop managing your kitchen. Let it manage you.",
    product: 'Product',
    company: 'Company',
    legal: 'Legal',
    copyright: '© 2025 Culina. All rights reserved.',
    madeWith: 'Made with 💚 in Italy · Powered by AI',
    productLinks: ['Features', 'How It Works', 'Kitchen Setup', 'Roadmap'],
    companyLinks: ['About Us', 'Careers', 'Blog', 'Press'],
    legalLinks: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Contact'],
  },
  sections: {
    features: {
      badge: 'Product Features',
      heading: 'Everything your kitchen',
      headingAccent: 'should do',
      subheading: 'Cameras watch your food. Your watch tracks your body. AI does the rest. Six intelligent modules that turn your kitchen into a self-running system.',
      cards: [
        { title: 'Inventory Intelligence', description: 'Cameras in your fridge, freezer, and pantry track every item automatically. Culina sees what you have, counts quantities, and knows expiry dates — no manual entry needed.', tag: 'Core' },
        { title: 'Smartwatch Health Sync', description: 'Connect your Apple Watch, Samsung Galaxy Watch, Garmin, or Fitbit. Culina reads your calories burned, heart rate, sleep, and activity — then adjusts your meals in real-time.', tag: 'New' },
        { title: 'Personalized AI Meals', description: "An AI that knows your taste, health goals, what's in your kitchen, AND how active your day was. Meals that perfectly match your body's needs — automatically.", tag: 'AI-Powered' },
        { title: 'Zero Waste Engine', description: 'Uses expiring items first, alerts you before food goes bad, and suggests "use-it-up" recipes. Our users waste 40% less food and save over €120/month.', tag: 'Sustainability' },
        { title: 'Auto Grocery Ordering', description: "Culina compares prices across 5+ retailers, waits for deals on non-urgent items, checks your calendar for when you're home, and auto-orders. You approve with one tap.", tag: 'Smart Order' },
        { title: 'Full Analytics Dashboard', description: 'Track spending, nutrition, waste, macros, and health trends in one beautiful dashboard. Weekly reports show money saved, food waste prevented, and nutrition adherence.', tag: 'Analytics' },
      ],
    },
    howItWorks: {
      badge: 'How It Works',
      heading: 'From chaos to',
      headingAccent: 'autonomous',
      subheading: 'Setting up Culina takes less than 15 minutes. From day one, your kitchen starts working for you — not the other way around.',
      stepLabel: 'Step',
      steps: [
        { title: 'Scan & Track Everything', description: 'Point your camera at your fridge, scan barcodes, or simply tell Culina what you bought. Our AI identifies items, estimates quantities, and tracks expiry dates across your entire kitchen.', features: ['Barcode scanning for packaged items', 'AI camera recognition for produce & bulk items', 'Voice input ("I bought 2 kg of chicken")', 'Multi-location: fridge, freezer, pantry, spice rack'] },
        { title: 'AI Plans Your Meals', description: 'Our Nutrition LLM creates personalized weekly meal plans based on what you already have, your dietary goals, taste preferences, and budget — minimizing waste and maximizing nutrition.', features: ['Uses expiring items first (zero waste)', 'Respects allergies, goals & preferences', 'Handles multiple household members', 'Adapts in real-time to plan changes'] },
        { title: "Auto-Order What's Missing", description: 'Culina identifies exactly what you need, compares prices across local retailers (Esselunga, Carrefour, Tesco), and orders for you — or presents a one-tap approval basket.', features: ['Smart price comparison across retailers', 'Threshold-based auto-replenishment', 'Brand substitution preferences', 'Flexible approval: full-auto to one-tap confirm'] },
        { title: 'Track Your Impact', description: 'See weekly reports showing money saved, food waste prevented, carbon footprint reduced, and nutritional adherence. Tangible proof your kitchen is working smarter.', features: ['Money saved vs. previous spending', 'Kg of food waste prevented', 'Carbon emissions avoided', 'Nutritional goal adherence %'] },
      ],
    },
    productDemo: {
      badge: 'Live Dashboard',
      heading: 'Your kitchen,',
      headingAccent: 'fully intelligent',
      subheading: 'Real-time analytics, AI predictions, nutrition tracking, and cost optimization — one beautiful dashboard.',
      tabs: ['Overview', 'Analytics', 'Nutrition', 'AI Predictions'],
      aiActive: 'AI Active',
      useTheseFirst: '⚠️ Use These First',
      tonightsAIPick: "🍽️ Tonight's AI Pick",
      startCookingGuide: 'Start Cooking Guide',
      weeklyBudget: '💳 Weekly Budget',
      underBudget: 'under budget this week 🎉',
      groceries: 'Groceries',
      diningOut: 'Dining Out',
      delivery: 'Delivery',
      itemsTracked: 'Items Tracked',
      expiringSoon: 'Expiring Soon',
      moneySaved: 'Money Saved',
      wastePrevention: 'Waste Prevention',
    },
    wearable: {
      badge: 'Wearable Integration',
      heading: 'Your body tells Culina',
      headingAccent: 'what to cook',
      subheading: 'Connect your smartwatch. Culina reads your calories burned, heart rate, sleep quality, and activity level — then adapts your meals in real-time for perfect nutrition.',
      connected: 'CONNECTED',
      connectBtn: 'Connect {brand} Watch',
      howItWorksTitle: 'How It Works',
      howItWorksSteps: [
        'Watch sends health data to Culina in real-time',
        'AI analyzes calories, sleep, heart rate & activity',
        'Meal plan auto-adjusts portions & nutrients',
        'You get perfectly optimized meals — automatically',
      ],
      weeklyActivity: 'Weekly Activity vs Meal Adjustment',
      thisWeek: 'This week',
      caloriesBurned: 'Calories Burned',
      stepsLabel: 'Steps',
      liveAdaptations: 'Live AI Meal Adaptations',
      todaySummary: "🎯 Today's Adaptive Summary",
      allAdjusted: '⚡ All meal adjustments applied automatically',
      privacyTitle: 'Privacy First',
      privacyText: 'Health data is encrypted end-to-end and processed on-device. Only aggregated insights are used for meal planning. You control what data to share.',
    },
    kitchenSetup: {
      badge: 'Kitchen Setup',
      heading: 'Set up your',
      headingAccent: 'smart kitchen',
      subheading: 'Install cameras in your fridge, pantry, and wherever you store groceries. Use our partner cameras or connect your existing ones.',
      setupSteps: [
        { title: 'Choose Your Camera', desc: 'Buy from partners or use existing' },
        { title: 'Select Locations', desc: 'Where to place cameras in your kitchen' },
        { title: 'Position & Mount', desc: '3D guided placement for optimal coverage' },
        { title: 'Connect to Culina', desc: 'WiFi pairing and AI calibration' },
        { title: 'Start Tracking', desc: 'AI begins learning your kitchen' },
      ],
      doYouHaveCamera: 'Do you have a camera already?',
      cameraSubtitle: 'Any WiFi camera works with Culina. Or grab one from our recommended partners.',
      useExisting: 'Use My Existing Camera',
      useExistingDesc: 'Connect any WiFi or IP camera',
      buyPartner: 'Buy from Partner Brands',
      buyPartnerDesc: 'Cameras tested and optimized for Culina',
      back: 'Back',
      nextStep: 'Next Step',
      joinWaitlist: 'Join Waitlist',
      readyTitle: 'Your Smart Kitchen is Ready! 🎉',
      readySubtitle: 'Culina AI is now learning your kitchen. Item recognition improves every day. Expect full accuracy within 48 hours.',
    },
    smartOrder: {
      badge: 'Smart Auto-Order',
      heading: 'Groceries that',
      headingAccent: 'order themselves',
      subheading: 'AI compares prices across retailers, waits for the best deals, checks your calendar, and delivers only when you are home.',
      savedThisMonth: 'Saved This Month',
      deliveryCost: 'Delivery Cost',
      priceComparisons: 'Price Comparisons',
      nextDelivery: 'Next Delivery',
      priorityCategories: [
        { label: 'Super Essential', desc: 'Must have in 1-2 days — auto-orders immediately' },
        { label: 'Essential', desc: 'Needed within 3-5 days — batches with other orders' },
        { label: 'Future Need', desc: 'Needed in 1-2 weeks — waits for best deals' },
      ],
      optimizationRules: [
        'Deliver only when home',
        'Batch orders to save on delivery',
        'Always pick cheapest retailer',
        'Wait for deals on non-urgent items',
        'Notify before auto-ordering',
      ],
      savingsTitle: '💰 Monthly Savings Breakdown',
      totalSaved: 'Total Saved',
    },
    downloadApp: {
      badge: 'Mobile App',
      heading: 'Take Culina',
      headingAccent: 'everywhere',
      subheading: 'Manage your kitchen on the go. Scan items, get recipes, track inventory, and let AI handle your grocery orders — all from your phone.',
      comingSoon: 'Coming Soon',
      androidTitle: 'Android APK',
      androidDesc: 'Direct download, no Play Store needed',
      iosTitle: 'iOS App',
      iosDesc: 'Available on the App Store',
      notifyMe: 'Notify Me When Ready',
      features: ['Real-time inventory', 'AI recipe suggestions', 'Barcode scanning', 'Smart grocery ordering', 'Nutrition tracking', 'Smartwatch sync', 'Offline mode'],
      apkNote: 'The APK will be available for direct download here. Join the waitlist above to get notified! 📱',
    },
  },
};

const it: Translations = {
  nav: {
    features: 'Funzionalità',
    howItWorks: 'Come Funziona',
    wearable: 'Wearable',
    kitchenSetup: 'La Tua Cucina',
    smartOrder: 'Ordine Intelligente',
    dashboard: 'Dashboard',
    joinWaitlist: 'Unisciti alla Lista',
  },
  hero: {
    badge: 'Intelligenza Artificiale per la Cucina — Telecamere + Smartwatch + AI',
    headline1: 'La tua cucina',
    headline2: 'si gestisce da sola.',
    headlineAccent: 'Tu mangi e basta.',
    subheadline:
      'Culina installa telecamere nel frigorifero e in dispensa per vedere ogni alimento che hai. Si collega al tuo smartwatch per sapere quanto sei attivo. Poi l\'AI pianifica i pasti, monitora la nutrizione e ordina la spesa — tutto in automatico.',
    joinWaitlist: 'Unisciti alla Lista d\'Attesa — È Gratis',
    seeHowItWorks: 'Scopri Come Funziona',
    stat1Label: 'Meno Sprechi Alimentari',
    stat2Label: 'Risparmiati a Settimana',
    stat3Label: 'Risparmio Mensile',
    stat4Label: 'Monitoraggio Salute',
    step1: 'Le telecamere\nvedono il cibo',
    step2: 'Il watch monitora\nla tua salute',
    step3: "L'AI pianifica\ni tuoi pasti",
    step4: 'Tu cucini\ne gusti',
    step5: "Ordina automaticamente\nciò che manca",
  },
  waitlist: {
    title: 'Unisciti alla',
    titleAccent: 'Lista Culina',
    subtitle:
      'Sii tra i primi a vivere l\'esperienza della cucina autonoma. I primi iscritti ricevono 3 mesi Premium gratis + accesso prioritario.',
    step: 'Passo',
    of: 'di',
    q1: {
      question: 'Quanto spesso ti preoccupi di cosa cucinare per cena?',
      options: ['Ogni giorno', 'Alcune volte a settimana', 'Raramente', 'Mai'],
    },
    q2: {
      question: 'Qual è la tua principale frustrazione in cucina?',
      options: [
        'Spreco di cibo',
        'Non raggiungere gli obiettivi di salute',
        'Spesa e budget',
        'Tempo per pianificare i pasti',
      ],
    },
    q3: {
      question: 'Come ti descriveresti?',
      options: [
        'Genitore impegnato / chef di famiglia',
        'Appassionato di fitness e salute',
        'Attento all\'ecologia e alla sostenibilità',
        'Giovane professionista / studente',
      ],
    },
    q4: {
      question: 'Quanto pagheresti per la pianificazione automatica dei pasti?',
      options: ['Niente, lo vorrei gratis', '€3–5 / mese', '€7–10 / mese', '€12+ / mese'],
    },
    emailStep: {
      title: 'Quasi fatto! Qual è la tua email?',
      placeholder: 'Il tuo indirizzo email',
      submit: 'Unisciti alla Lista',
      privacy: 'Niente spam, mai. Ti scriveremo solo per i lanci di Culina.',
    },
    success: {
      title: 'Sei dentro! 🎉',
      message:
        'Benvenuto nella famiglia Culina. Ti contatteremo non appena l\'accesso anticipato sarà disponibile. Riceverai 3 mesi Premium gratis come early adopter.',
      position: 'nella lista d\'attesa',
    },
  },
  footer: {
    tagline:
      'La prima piattaforma di intelligenza autonoma per la cucina al mondo. Smettila di gestire la tua cucina. Lascia che gestisca te.',
    product: 'Prodotto',
    company: 'Azienda',
    legal: 'Legale',
    copyright: '© 2025 Culina. Tutti i diritti riservati.',
    madeWith: 'Fatto con 💚 in Italia · Powered by AI',
    productLinks: ['Funzionalità', 'Come Funziona', 'Impostazione Cucina', 'Roadmap'],
    companyLinks: ['Chi Siamo', 'Lavora con Noi', 'Blog', 'Stampa'],
    legalLinks: ['Privacy Policy', 'Termini di Servizio', 'Cookie Policy', 'GDPR', 'Contatti'],
  },
  sections: {
    features: {
      badge: 'Funzionalità del Prodotto',
      heading: 'Tutto ciò che la tua cucina',
      headingAccent: 'dovrebbe fare',
      subheading: 'Le telecamere sorvegliano il cibo. Il tuo orologio monitora il corpo. L\'AI fa il resto. Sei moduli intelligenti che trasformano la tua cucina in un sistema automatico.',
      cards: [
        { title: 'Intelligenza Inventario', description: 'Le telecamere nel tuo frigo, congelatore e dispensa tracciano ogni articolo automaticamente. Culina vede cosa hai, conta le quantità e conosce le scadenze — senza inserimento manuale.', tag: 'Core' },
        { title: 'Sync Salute Smartwatch', description: 'Collega il tuo Apple Watch, Samsung Galaxy Watch, Garmin o Fitbit. Culina legge calorie bruciate, frequenza cardiaca, sonno e attività — e adatta i pasti in tempo reale.', tag: 'Novità' },
        { title: 'Pasti AI Personalizzati', description: "Un'AI che conosce i tuoi gusti, obiettivi di salute, cosa hai in cucina E quanto sei stato attivo. Pasti perfettamente adatti alle esigenze del tuo corpo — automaticamente.", tag: 'AI' },
        { title: 'Motore Anti-Spreco', description: 'Usa prima gli alimenti in scadenza, ti avvisa prima che il cibo vada a male e suggerisce ricette "usa e non sprecare". I nostri utenti sprecano il 40% in meno e risparmiano oltre €120/mese.', tag: 'Sostenibilità' },
        { title: 'Ordine Automatico Spesa', description: 'Culina confronta i prezzi di 5+ rivenditori, aspetta offerte per articoli non urgenti, controlla il tuo calendario e ordina automaticamente. Tu approvi con un tocco.', tag: 'Smart Order' },
        { title: 'Dashboard Analitica Completa', description: 'Traccia spese, nutrizione, sprechi, macro e tendenze di salute in un\'unica bella dashboard. Report settimanali mostrano soldi risparmiati, sprechi evitati e aderenza nutrizionale.', tag: 'Analisi' },
      ],
    },
    howItWorks: {
      badge: 'Come Funziona',
      heading: 'Dal caos all\'',
      headingAccent: 'autonomia',
      subheading: 'Configurare Culina richiede meno di 15 minuti. Dal primo giorno, la tua cucina lavora per te — non il contrario.',
      stepLabel: 'Passo',
      steps: [
        { title: 'Scansiona e Traccia Tutto', description: 'Punta la telecamera sul frigo, scansiona i codici a barre o di\' semplicemente a Culina cosa hai comprato. L\'AI identifica gli articoli, stima le quantità e traccia le scadenze.', features: ['Scansione codici a barre per prodotti confezionati', 'Riconoscimento AI per prodotti sfusi', 'Input vocale ("Ho comprato 2 kg di pollo")', 'Multi-posizione: frigo, congelatore, dispensa, porta spezie'] },
        { title: 'L\'AI Pianifica i Tuoi Pasti', description: 'Il nostro Nutrition LLM crea piani pasto settimanali personalizzati basati su ciò che hai già, i tuoi obiettivi dietetici, preferenze di gusto e budget — minimizzando gli sprechi.', features: ['Usa prima gli articoli in scadenza (zero sprechi)', 'Rispetta allergie, obiettivi e preferenze', 'Gestisce più membri della famiglia', 'Si adatta in tempo reale ai cambiamenti del piano'] },
        { title: 'Ordina Automaticamente Ciò che Manca', description: 'Culina identifica esattamente di cosa hai bisogno, confronta i prezzi tra rivenditori locali e ordina per te — o presenta un carrello da approvare con un tocco.', features: ['Confronto prezzi intelligente tra rivenditori', 'Rifornimento automatico basato su soglie', 'Preferenze di sostituzione marca', 'Approvazione flessibile: full-auto o conferma con un tocco'] },
        { title: 'Traccia il Tuo Impatto', description: 'Visualizza report settimanali con soldi risparmiati, sprechi evitati, impronta carbonica ridotta e aderenza nutrizionale. Prova tangibile che la tua cucina funziona in modo più intelligente.', features: ['Soldi risparmiati vs spesa precedente', 'Kg di cibo sprecato evitato', 'Emissioni di carbonio evitate', 'Percentuale di aderenza agli obiettivi nutrizionali'] },
      ],
    },
    productDemo: {
      badge: 'Dashboard in Tempo Reale',
      heading: 'La tua cucina,',
      headingAccent: 'completamente intelligente',
      subheading: 'Analisi in tempo reale, previsioni AI, monitoraggio nutrizionale e ottimizzazione dei costi — in un\'unica bella dashboard.',
      tabs: ['Panoramica', 'Analisi', 'Nutrizione', 'Previsioni AI'],
      aiActive: 'AI Attiva',
      useTheseFirst: '⚠️ Usa Questi Prima',
      tonightsAIPick: '🍽️ Scelta AI di Stasera',
      startCookingGuide: 'Inizia la Guida alla Cottura',
      weeklyBudget: '💳 Budget Settimanale',
      underBudget: 'sotto budget questa settimana 🎉',
      groceries: 'Spesa',
      diningOut: 'Ristoranti',
      delivery: 'Consegne',
      itemsTracked: 'Articoli Tracciati',
      expiringSoon: 'In Scadenza',
      moneySaved: 'Soldi Risparmiati',
      wastePrevention: 'Prevenzione Sprechi',
    },
    wearable: {
      badge: 'Integrazione Wearable',
      heading: 'Il tuo corpo dice a Culina',
      headingAccent: 'cosa cucinare',
      subheading: 'Collega il tuo smartwatch. Culina legge calorie bruciate, frequenza cardiaca, qualità del sonno e livello di attività — poi adatta i tuoi pasti in tempo reale per una nutrizione perfetta.',
      connected: 'CONNESSO',
      connectBtn: 'Connetti {brand} Watch',
      howItWorksTitle: 'Come Funziona',
      howItWorksSteps: [
        'L\'orologio invia dati di salute a Culina in tempo reale',
        'L\'AI analizza calorie, sonno, frequenza cardiaca e attività',
        'Il piano pasti si adatta automaticamente a porzioni e nutrienti',
        'Ricevi pasti perfettamente ottimizzati — automaticamente',
      ],
      weeklyActivity: 'Attività Settimanale vs Adattamento Pasti',
      thisWeek: 'Questa settimana',
      caloriesBurned: 'Calorie Bruciate',
      stepsLabel: 'Passi',
      liveAdaptations: 'Adattamenti AI in Tempo Reale',
      todaySummary: '🎯 Riepilogo Adattivo di Oggi',
      allAdjusted: '⚡ Tutti gli adattamenti ai pasti applicati automaticamente',
      privacyTitle: 'Privacy Prima di Tutto',
      privacyText: 'I dati di salute sono crittografati end-to-end e elaborati sul dispositivo. Solo insight aggregati vengono usati per la pianificazione dei pasti. Tu controlli quali dati condividere.',
    },
    kitchenSetup: {
      badge: 'Configurazione Cucina',
      heading: 'Configura la tua',
      headingAccent: 'cucina intelligente',
      subheading: 'Installa telecamere nel frigo, dispensa e ovunque conservi i generi alimentari. Usa le nostre telecamere partner o collega quelle che hai già.',
      setupSteps: [
        { title: 'Scegli la Telecamera', desc: 'Acquista dai partner o usa quella esistente' },
        { title: 'Seleziona le Posizioni', desc: 'Dove posizionare le telecamere in cucina' },
        { title: 'Posiziona e Monta', desc: 'Guida 3D per una copertura ottimale' },
        { title: 'Connetti a Culina', desc: 'Abbinamento WiFi e calibrazione AI' },
        { title: 'Inizia il Tracciamento', desc: 'L\'AI inizia ad imparare la tua cucina' },
      ],
      doYouHaveCamera: 'Hai già una telecamera?',
      cameraSubtitle: 'Qualsiasi telecamera WiFi funziona con Culina. O prendine una dai nostri partner consigliati.',
      useExisting: 'Usa la Mia Telecamera Esistente',
      useExistingDesc: 'Collega qualsiasi telecamera WiFi o IP',
      buyPartner: 'Acquista dai Brand Partner',
      buyPartnerDesc: 'Telecamere testate e ottimizzate per Culina',
      back: 'Indietro',
      nextStep: 'Passo Successivo',
      joinWaitlist: 'Unisciti alla Lista',
      readyTitle: 'La Tua Cucina Intelligente è Pronta! 🎉',
      readySubtitle: 'Culina AI sta imparando la tua cucina. Il riconoscimento degli articoli migliora ogni giorno. Prevedi la piena precisione entro 48 ore.',
    },
    smartOrder: {
      badge: 'Ordine Automatico Intelligente',
      heading: 'La spesa che',
      headingAccent: 'si ordina da sola',
      subheading: 'L\'AI confronta i prezzi tra rivenditori, aspetta le migliori offerte, controlla il tuo calendario e consegna solo quando sei a casa.',
      savedThisMonth: 'Risparmiato Questo Mese',
      deliveryCost: 'Costo di Consegna',
      priceComparisons: 'Confronti Prezzi',
      nextDelivery: 'Prossima Consegna',
      priorityCategories: [
        { label: 'Super Essenziale', desc: 'Da avere in 1-2 giorni — ordine automatico immediato' },
        { label: 'Essenziale', desc: 'Necessario entro 3-5 giorni — raggruppato con altri ordini' },
        { label: 'Bisogno Futuro', desc: 'Necessario in 1-2 settimane — aspetta le migliori offerte' },
      ],
      optimizationRules: [
        'Consegna solo quando sei a casa',
        'Raggruppa gli ordini per risparmiare sulla consegna',
        'Scegli sempre il rivenditore più economico',
        'Aspetta offerte per articoli non urgenti',
        'Notifica prima dell\'ordine automatico',
      ],
      savingsTitle: '💰 Riepilogo Risparmi Mensili',
      totalSaved: 'Totale Risparmiato',
    },
    downloadApp: {
      badge: 'App Mobile',
      heading: 'Porta Culina',
      headingAccent: 'ovunque',
      subheading: 'Gestisci la tua cucina in movimento. Scansiona articoli, ottieni ricette, traccia l\'inventario e lascia che l\'AI gestisca i tuoi ordini — tutto dal telefono.',
      comingSoon: 'In Arrivo',
      androidTitle: 'APK Android',
      androidDesc: 'Download diretto, senza Play Store',
      iosTitle: 'App iOS',
      iosDesc: 'Disponibile sull\'App Store',
      notifyMe: 'Avvisami Quando è Pronta',
      features: ['Inventario in tempo reale', 'Suggerimenti ricette AI', 'Scansione codici a barre', 'Ordine spesa intelligente', 'Monitoraggio nutrizionale', 'Sync smartwatch', 'Modalità offline'],
      apkNote: 'L\'APK sarà disponibile per il download diretto qui. Unisciti alla lista sopra per essere avvisato! 📱',
    },
  },
};

const fr: Translations = {
  nav: {
    features: 'Fonctionnalités',
    howItWorks: 'Comment Ça Marche',
    wearable: 'Wearable',
    kitchenSetup: 'Ma Cuisine',
    smartOrder: 'Commande Intelligente',
    dashboard: 'Tableau de Bord',
    joinWaitlist: 'Rejoindre la Liste',
  },
  hero: {
    badge: 'Intelligence Artificielle pour la Cuisine — Caméras + Montre + IA',
    headline1: 'Votre cuisine',
    headline2: 'se gère seule.',
    headlineAccent: 'Vous mangez, c\'est tout.',
    subheadline:
      'Culina installe des caméras dans votre réfrigérateur et votre garde-manger pour voir chaque aliment. Elle se connecte à votre montre intelligente pour suivre votre activité. L\'IA planifie les repas, suit la nutrition et commande les courses — tout automatiquement.',
    joinWaitlist: "Rejoindre la Liste — C'est Gratuit",
    seeHowItWorks: 'Voir Comment Ça Marche',
    stat1Label: 'Moins de Gaspillage',
    stat2Label: 'Économisées par Semaine',
    stat3Label: 'Économies Mensuelles',
    stat4Label: 'Suivi Santé',
    step1: 'Les caméras\nvoient vos aliments',
    step2: 'La montre suit\nvotre santé',
    step3: "L'IA planifie\nvos repas",
    step4: 'Vous cuisinez\net dégustez',
    step5: "Commande auto\nce qu'il faut",
  },
  waitlist: {
    title: 'Rejoignez la',
    titleAccent: 'Liste Culina',
    subtitle:
      'Soyez parmi les premiers à vivre l\'expérience de la cuisine autonome. Les premiers membres reçoivent 3 mois Premium gratuits + accès prioritaire.',
    step: 'Étape',
    of: 'sur',
    q1: {
      question: 'À quelle fréquence vous stressez-vous pour décider quoi cuisiner ?',
      options: ['Tous les jours', 'Quelques fois par semaine', 'Rarement', 'Jamais'],
    },
    q2: {
      question: 'Quelle est votre plus grande frustration en cuisine ?',
      options: [
        'Gaspillage alimentaire',
        'Ne pas atteindre les objectifs santé',
        'Courses et budget',
        'Temps passé à planifier',
      ],
    },
    q3: {
      question: 'Comment vous décririez-vous ?',
      options: [
        'Parent occupé / chef de famille',
        'Passionné de fitness et santé',
        'Écolo et développement durable',
        'Jeune professionnel / étudiant',
      ],
    },
    q4: {
      question: 'Combien paieriez-vous pour une planification automatique des repas ?',
      options: ['Rien, je le veux gratuit', '3–5€ / mois', '7–10€ / mois', '12€+ / mois'],
    },
    emailStep: {
      title: 'Presque terminé ! Quel est votre email ?',
      placeholder: 'Votre adresse email',
      submit: 'Rejoindre la Liste',
      privacy: "Pas de spam, jamais. Nous vous écrirons uniquement pour les lancements de Culina.",
    },
    success: {
      title: "Vous êtes inscrit ! 🎉",
      message:
        "Bienvenue dans la famille Culina. Nous vous contacterons dès que l'accès anticipé sera disponible. Vous recevrez 3 mois Premium gratuits.",
      position: 'sur la liste d\'attente',
    },
  },
  footer: {
    tagline:
      "La première plateforme d'intelligence culinaire autonome au monde. Arrêtez de gérer votre cuisine. Laissez-la vous gérer.",
    product: 'Produit',
    company: 'Entreprise',
    legal: 'Légal',
    copyright: '© 2025 Culina. Tous droits réservés.',
    madeWith: 'Fait avec 💚 en Italie · Propulsé par IA',
    productLinks: ['Fonctionnalités', 'Comment Ça Marche', 'Installation Cuisine', 'Feuille de Route'],
    companyLinks: ['À Propos', 'Carrières', 'Blog', 'Presse'],
    legalLinks: ['Politique de Confidentialité', 'Conditions d\'Utilisation', 'Cookies', 'RGPD', 'Contact'],
  },
  sections: {
    features: {
      badge: 'Fonctionnalités du Produit',
      heading: 'Tout ce que votre cuisine',
      headingAccent: 'devrait faire',
      subheading: 'Les caméras surveillent vos aliments. Votre montre suit votre corps. L\'IA fait le reste. Six modules intelligents qui transforment votre cuisine en système automatique.',
      cards: [
        { title: 'Intelligence Inventaire', description: 'Les caméras dans votre réfrigérateur, congélateur et garde-manger suivent chaque article automatiquement. Culina voit ce que vous avez, compte les quantités et connaît les dates d\'expiration.', tag: 'Core' },
        { title: 'Sync Santé Montre', description: 'Connectez votre Apple Watch, Samsung Galaxy Watch, Garmin ou Fitbit. Culina lit vos calories brûlées, fréquence cardiaque, sommeil et activité — puis ajuste vos repas en temps réel.', tag: 'Nouveau' },
        { title: 'Repas IA Personnalisés', description: "Une IA qui connaît vos goûts, objectifs santé, ce qu'il y a dans votre cuisine ET votre niveau d'activité. Des repas parfaitement adaptés aux besoins de votre corps — automatiquement.", tag: 'IA' },
        { title: 'Moteur Zéro Gaspillage', description: 'Utilise en premier les articles périmés, vous alerte avant que la nourriture se gâte et suggère des recettes "anti-gaspi". Nos utilisateurs gaspillent 40% moins et économisent plus de €120/mois.', tag: 'Durabilité' },
        { title: 'Commande Auto Courses', description: 'Culina compare les prix dans 5+ enseignes, attend les promotions pour les articles non urgents, vérifie votre calendrier et commande automatiquement. Vous approuvez en un tap.', tag: 'Smart Order' },
        { title: 'Tableau de Bord Analytique', description: 'Suivez dépenses, nutrition, gaspillage, macros et tendances santé dans un tableau de bord. Des rapports hebdomadaires montrent les économies, le gaspillage évité et l\'adhérence nutritionnelle.', tag: 'Analytique' },
      ],
    },
    howItWorks: {
      badge: 'Comment Ça Marche',
      heading: 'Du chaos à l\'',
      headingAccent: 'autonomie',
      subheading: 'Configurer Culina prend moins de 15 minutes. Dès le premier jour, votre cuisine travaille pour vous — pas l\'inverse.',
      stepLabel: 'Étape',
      steps: [
        { title: 'Scannez et Suivez Tout', description: 'Pointez votre caméra sur le réfrigérateur, scannez les codes-barres ou dites simplement à Culina ce que vous avez acheté. L\'IA identifie les articles, estime les quantités et suit les dates d\'expiration.', features: ['Scan codes-barres pour produits emballés', 'Reconnaissance IA pour produits frais et vrac', 'Entrée vocale ("J\'ai acheté 2 kg de poulet")', 'Multi-emplacement : frigo, congélateur, garde-manger'] },
        { title: 'L\'IA Planifie vos Repas', description: 'Notre LLM Nutrition crée des plans de repas hebdomadaires personnalisés basés sur ce que vous avez déjà, vos objectifs diététiques, préférences et budget — minimisant le gaspillage.', features: ['Utilise en premier les articles périmés (zéro gaspi)', 'Respecte allergies, objectifs et préférences', 'Gère plusieurs membres du foyer', 'S\'adapte en temps réel aux changements de plan'] },
        { title: "Commander ce qui Manque", description: 'Culina identifie exactement ce dont vous avez besoin, compare les prix chez les enseignes locales et commande pour vous — ou présente un panier à approuver en un tap.', features: ['Comparaison intelligente des prix', 'Réapprovisionnement automatique par seuil', 'Préférences de substitution de marque', 'Approbation flexible : full-auto ou confirmation en un tap'] },
        { title: 'Suivez votre Impact', description: 'Consultez des rapports hebdomadaires sur les économies, le gaspillage évité, l\'empreinte carbone réduite et l\'adhérence nutritionnelle. Preuve tangible que votre cuisine est plus intelligente.', features: ['Économies vs dépenses précédentes', 'Kg de gaspillage alimentaire évité', 'Émissions carbone évitées', '% d\'adhérence aux objectifs nutritionnels'] },
      ],
    },
    productDemo: {
      badge: 'Tableau de Bord Live',
      heading: 'Votre cuisine,',
      headingAccent: 'pleinement intelligente',
      subheading: 'Analyses en temps réel, prédictions IA, suivi nutritionnel et optimisation des coûts — un seul beau tableau de bord.',
      tabs: ['Vue d\'ensemble', 'Analytique', 'Nutrition', 'Prédictions IA'],
      aiActive: 'IA Active',
      useTheseFirst: '⚠️ À Utiliser en Premier',
      tonightsAIPick: '🍽️ Choix IA ce Soir',
      startCookingGuide: 'Démarrer le Guide Cuisine',
      weeklyBudget: '💳 Budget Hebdomadaire',
      underBudget: 'sous le budget cette semaine 🎉',
      groceries: 'Courses',
      diningOut: 'Restaurants',
      delivery: 'Livraison',
      itemsTracked: 'Articles Suivis',
      expiringSoon: 'Bientôt Périmés',
      moneySaved: 'Économies',
      wastePrevention: 'Prévention Gaspillage',
    },
    wearable: {
      badge: 'Intégration Wearable',
      heading: 'Votre corps dit à Culina',
      headingAccent: 'quoi cuisiner',
      subheading: 'Connectez votre montre intelligente. Culina lit vos calories brûlées, fréquence cardiaque, qualité du sommeil et activité — puis adapte vos repas en temps réel.',
      connected: 'CONNECTÉ',
      connectBtn: 'Connecter {brand}',
      howItWorksTitle: 'Comment Ça Marche',
      howItWorksSteps: [
        'La montre envoie les données de santé à Culina en temps réel',
        'L\'IA analyse calories, sommeil, fréquence cardiaque et activité',
        'Le plan de repas ajuste automatiquement les portions et nutriments',
        'Vous obtenez des repas parfaitement optimisés — automatiquement',
      ],
      weeklyActivity: 'Activité Hebdomadaire vs Ajustement Repas',
      thisWeek: 'Cette semaine',
      caloriesBurned: 'Calories Brûlées',
      stepsLabel: 'Pas',
      liveAdaptations: 'Adaptations IA en Direct',
      todaySummary: '🎯 Résumé Adaptatif du Jour',
      allAdjusted: '⚡ Tous les ajustements de repas appliqués automatiquement',
      privacyTitle: 'La Confidentialité d\'Abord',
      privacyText: 'Les données de santé sont chiffrées de bout en bout et traitées sur l\'appareil. Seuls des insights agrégés sont utilisés pour la planification des repas. Vous contrôlez les données partagées.',
    },
    kitchenSetup: {
      badge: 'Installation Cuisine',
      heading: 'Configurez votre',
      headingAccent: 'cuisine intelligente',
      subheading: 'Installez des caméras dans votre réfrigérateur, garde-manger et partout où vous stockez vos courses. Utilisez nos caméras partenaires ou connectez les vôtres.',
      setupSteps: [
        { title: 'Choisir votre Caméra', desc: 'Achetez chez nos partenaires ou utilisez l\'existant' },
        { title: 'Sélectionner les Emplacements', desc: 'Où placer les caméras dans votre cuisine' },
        { title: 'Positionner et Fixer', desc: 'Guide 3D pour une couverture optimale' },
        { title: 'Connecter à Culina', desc: 'Jumelage WiFi et calibration IA' },
        { title: 'Démarrer le Suivi', desc: 'L\'IA commence à apprendre votre cuisine' },
      ],
      doYouHaveCamera: 'Avez-vous déjà une caméra ?',
      cameraSubtitle: 'Toute caméra WiFi fonctionne avec Culina. Ou procurez-vous-en une chez nos partenaires recommandés.',
      useExisting: 'Utiliser ma Caméra Existante',
      useExistingDesc: 'Connectez n\'importe quelle caméra WiFi ou IP',
      buyPartner: 'Acheter chez nos Partenaires',
      buyPartnerDesc: 'Caméras testées et optimisées pour Culina',
      back: 'Retour',
      nextStep: 'Étape Suivante',
      joinWaitlist: 'Rejoindre la Liste',
      readyTitle: 'Votre Cuisine Intelligente est Prête ! 🎉',
      readySubtitle: 'Culina IA apprend maintenant votre cuisine. La reconnaissance des articles s\'améliore chaque jour. Attendez une précision totale en 48 heures.',
    },
    smartOrder: {
      badge: 'Commande Auto Intelligente',
      heading: 'Des courses qui',
      headingAccent: 'se commandent seules',
      subheading: 'L\'IA compare les prix entre enseignes, attend les meilleures offres, vérifie votre calendrier et livre uniquement quand vous êtes chez vous.',
      savedThisMonth: 'Économisé ce Mois',
      deliveryCost: 'Frais de Livraison',
      priceComparisons: 'Comparaisons de Prix',
      nextDelivery: 'Prochaine Livraison',
      priorityCategories: [
        { label: 'Super Essentiel', desc: 'À avoir en 1-2 jours — commande automatique immédiate' },
        { label: 'Essentiel', desc: 'Nécessaire sous 3-5 jours — groupé avec d\'autres commandes' },
        { label: 'Besoin Futur', desc: 'Nécessaire en 1-2 semaines — attend les meilleures offres' },
      ],
      optimizationRules: [
        'Livrer uniquement quand vous êtes chez vous',
        'Grouper les commandes pour économiser la livraison',
        'Toujours choisir l\'enseigne la moins chère',
        'Attendre les promotions pour les articles non urgents',
        'Notifier avant la commande automatique',
      ],
      savingsTitle: '💰 Détail des Économies Mensuelles',
      totalSaved: 'Total Économisé',
    },
    downloadApp: {
      badge: 'Application Mobile',
      heading: 'Emportez Culina',
      headingAccent: 'partout',
      subheading: 'Gérez votre cuisine en déplacement. Scannez des articles, obtenez des recettes, suivez l\'inventaire et laissez l\'IA gérer vos courses — tout depuis votre téléphone.',
      comingSoon: 'Bientôt Disponible',
      androidTitle: 'APK Android',
      androidDesc: 'Téléchargement direct, sans Play Store',
      iosTitle: 'App iOS',
      iosDesc: 'Disponible sur l\'App Store',
      notifyMe: 'Me Notifier Quand C\'est Prêt',
      features: ['Inventaire en temps réel', 'Suggestions de recettes IA', 'Scan de codes-barres', 'Commande intelligente', 'Suivi nutritionnel', 'Sync montre', 'Mode hors ligne'],
      apkNote: 'L\'APK sera disponible en téléchargement direct ici. Rejoignez la liste ci-dessus pour être notifié ! 📱',
    },
  },
};

const es: Translations = {
  nav: {
    features: 'Funcionalidades',
    howItWorks: 'Cómo Funciona',
    wearable: 'Wearable',
    kitchenSetup: 'Mi Cocina',
    smartOrder: 'Pedido Inteligente',
    dashboard: 'Panel',
    joinWaitlist: 'Unirse a la Lista',
  },
  hero: {
    badge: 'Inteligencia Artificial para la Cocina — Cámaras + Smartwatch + IA',
    headline1: 'Tu cocina',
    headline2: 'se gestiona sola.',
    headlineAccent: 'Tú solo comes.',
    subheadline:
      'Culina instala cámaras en tu nevera y despensa para ver cada alimento que tienes. Se conecta a tu smartwatch para saber cuán activo eres. Luego la IA planifica comidas, rastrea la nutrición y pide la compra — todo automáticamente.',
    joinWaitlist: 'Únete a la Lista — Es Gratis',
    seeHowItWorks: 'Ver Cómo Funciona',
    stat1Label: 'Menos Desperdicio',
    stat2Label: 'Ahorradas por Semana',
    stat3Label: 'Ahorro Mensual',
    stat4Label: 'Seguimiento Salud',
    step1: 'Las cámaras\nven tu comida',
    step2: 'El reloj rastrea\ntu salud',
    step3: 'La IA planifica\ntus comidas',
    step4: 'Cocinas\ny disfrutas',
    step5: "Pide automáticamente\nlo que falta",
  },
  waitlist: {
    title: 'Únete a la',
    titleAccent: 'Lista de Culina',
    subtitle:
      'Sé de los primeros en vivir la experiencia de la cocina autónoma. Los primeros miembros reciben 3 meses Premium gratis + acceso prioritario.',
    step: 'Paso',
    of: 'de',
    q1: {
      question: '¿Con qué frecuencia te estresas por decidir qué cocinar?',
      options: ['Todos los días', 'Varias veces por semana', 'Raramente', 'Nunca'],
    },
    q2: {
      question: '¿Cuál es tu mayor frustración en la cocina?',
      options: [
        'Desperdicio de alimentos',
        'No alcanzar objetivos de salud',
        'Compras y presupuesto',
        'Tiempo planificando comidas',
      ],
    },
    q3: {
      question: '¿Cómo te describirías?',
      options: [
        'Padre/madre ocupado / chef familiar',
        'Apasionado del fitness y la salud',
        'Concienciado con el medio ambiente',
        'Joven profesional / estudiante',
      ],
    },
    q4: {
      question: '¿Cuánto pagarías por una planificación automática de comidas?',
      options: ['Nada, lo quiero gratis', '3–5€ / mes', '7–10€ / mes', '12€+ / mes'],
    },
    emailStep: {
      title: '¡Casi listo! ¿Cuál es tu email?',
      placeholder: 'Tu dirección de correo',
      submit: 'Unirse a la Lista',
      privacy: 'Sin spam, nunca. Solo te escribiremos sobre los lanzamientos de Culina.',
    },
    success: {
      title: '¡Estás dentro! 🎉',
      message:
        'Bienvenido a la familia Culina. Te contactaremos en cuanto el acceso anticipado esté listo. Recibirás 3 meses Premium gratis como early adopter.',
      position: 'en la lista de espera',
    },
  },
  footer: {
    tagline:
      'La primera plataforma de inteligencia culinaria autónoma del mundo. Deja de gestionar tu cocina. Deja que te gestione ella.',
    product: 'Producto',
    company: 'Empresa',
    legal: 'Legal',
    copyright: '© 2025 Culina. Todos los derechos reservados.',
    madeWith: 'Hecho con 💚 en Italia · Impulsado por IA',
    productLinks: ['Funcionalidades', 'Cómo Funciona', 'Configuración Cocina', 'Hoja de Ruta'],
    companyLinks: ['Sobre Nosotros', 'Trabaja con Nosotros', 'Blog', 'Prensa'],
    legalLinks: ['Política de Privacidad', 'Términos de Servicio', 'Cookies', 'RGPD', 'Contacto'],
  },
  sections: {
    features: {
      badge: 'Funcionalidades del Producto',
      heading: 'Todo lo que tu cocina',
      headingAccent: 'debería hacer',
      subheading: 'Las cámaras vigilan tu comida. Tu reloj monitorea tu cuerpo. La IA hace el resto. Seis módulos inteligentes que convierten tu cocina en un sistema autónomo.',
      cards: [
        { title: 'Inteligencia de Inventario', description: 'Las cámaras en tu nevera, congelador y despensa rastrean cada artículo automáticamente. Culina ve lo que tienes, cuenta cantidades y conoce las fechas de caducidad.', tag: 'Core' },
        { title: 'Sync Salud Smartwatch', description: 'Conecta tu Apple Watch, Samsung Galaxy Watch, Garmin o Fitbit. Culina lee calorías quemadas, frecuencia cardíaca, sueño y actividad — y ajusta tus comidas en tiempo real.', tag: 'Nuevo' },
        { title: 'Comidas IA Personalizadas', description: 'Una IA que conoce tus gustos, objetivos de salud, lo que hay en tu cocina Y cuán activo fue tu día. Comidas perfectamente adaptadas a las necesidades de tu cuerpo — automáticamente.', tag: 'IA' },
        { title: 'Motor Cero Desperdicio', description: 'Usa primero los artículos por caducar, te alerta antes de que la comida se eche a perder y sugiere recetas "aprovecha todo". Nuestros usuarios desperdician 40% menos y ahorran más de €120/mes.', tag: 'Sostenibilidad' },
        { title: 'Pedido Automático de Compras', description: 'Culina compara precios en 5+ tiendas, espera ofertas en artículos no urgentes, revisa tu calendario y hace pedidos automáticamente. Tú apruebas con un toque.', tag: 'Smart Order' },
        { title: 'Panel de Análisis Completo', description: 'Rastrea gastos, nutrición, desperdicio, macros y tendencias de salud en un hermoso panel. Informes semanales muestran dinero ahorrado, desperdicio evitado y adherencia nutricional.', tag: 'Análisis' },
      ],
    },
    howItWorks: {
      badge: 'Cómo Funciona',
      heading: 'Del caos a lo',
      headingAccent: 'autónomo',
      subheading: 'Configurar Culina lleva menos de 15 minutos. Desde el primer día, tu cocina trabaja para ti — no al revés.',
      stepLabel: 'Paso',
      steps: [
        { title: 'Escanea y Rastrea Todo', description: 'Apunta tu cámara a la nevera, escanea códigos de barras o simplemente dile a Culina qué compraste. La IA identifica artículos, estima cantidades y rastrea fechas de caducidad.', features: ['Escaneo de códigos de barras para productos envasados', 'Reconocimiento IA para productos frescos y a granel', 'Entrada de voz ("Compré 2 kg de pollo")', 'Multi-ubicación: nevera, congelador, despensa, especias'] },
        { title: 'La IA Planifica tus Comidas', description: 'Nuestro LLM de Nutrición crea planes de comidas semanales personalizados basados en lo que ya tienes, tus objetivos dietéticos, preferencias de sabor y presupuesto.', features: ['Usa primero los artículos por caducar (cero desperdicio)', 'Respeta alergias, objetivos y preferencias', 'Gestiona múltiples miembros del hogar', 'Se adapta en tiempo real a los cambios del plan'] },
        { title: 'Pedir Automáticamente lo que Falta', description: 'Culina identifica exactamente lo que necesitas, compara precios en tiendas locales y hace el pedido por ti — o presenta un carrito para aprobar con un toque.', features: ['Comparación inteligente de precios entre tiendas', 'Reposición automática basada en umbrales', 'Preferencias de sustitución de marca', 'Aprobación flexible: total-auto o confirmación con un toque'] },
        { title: 'Rastrea tu Impacto', description: 'Consulta informes semanales con dinero ahorrado, desperdicio evitado, huella de carbono reducida y adherencia nutricional. Prueba tangible de que tu cocina funciona más inteligentemente.', features: ['Dinero ahorrado vs. gasto anterior', 'Kg de desperdicio alimentario evitado', 'Emisiones de carbono evitadas', '% de adherencia a objetivos nutricionales'] },
      ],
    },
    productDemo: {
      badge: 'Panel en Vivo',
      heading: 'Tu cocina,',
      headingAccent: 'completamente inteligente',
      subheading: 'Análisis en tiempo real, predicciones IA, seguimiento nutricional y optimización de costos — un solo y hermoso panel.',
      tabs: ['Vista General', 'Análisis', 'Nutrición', 'Predicciones IA'],
      aiActive: 'IA Activa',
      useTheseFirst: '⚠️ Usa Estos Primero',
      tonightsAIPick: '🍽️ Elección IA de Esta Noche',
      startCookingGuide: 'Iniciar Guía de Cocina',
      weeklyBudget: '💳 Presupuesto Semanal',
      underBudget: 'por debajo del presupuesto esta semana 🎉',
      groceries: 'Compras',
      diningOut: 'Restaurantes',
      delivery: 'Delivery',
      itemsTracked: 'Artículos Rastreados',
      expiringSoon: 'Por Caducar',
      moneySaved: 'Dinero Ahorrado',
      wastePrevention: 'Prevención de Desperdicio',
    },
    wearable: {
      badge: 'Integración Wearable',
      heading: 'Tu cuerpo le dice a Culina',
      headingAccent: 'qué cocinar',
      subheading: 'Conecta tu smartwatch. Culina lee calorías quemadas, frecuencia cardíaca, calidad del sueño y nivel de actividad — luego adapta tus comidas en tiempo real.',
      connected: 'CONECTADO',
      connectBtn: 'Conectar {brand}',
      howItWorksTitle: 'Cómo Funciona',
      howItWorksSteps: [
        'El reloj envía datos de salud a Culina en tiempo real',
        'La IA analiza calorías, sueño, frecuencia cardíaca y actividad',
        'El plan de comidas ajusta automáticamente porciones y nutrientes',
        'Obtienes comidas perfectamente optimizadas — automáticamente',
      ],
      weeklyActivity: 'Actividad Semanal vs Ajuste de Comidas',
      thisWeek: 'Esta semana',
      caloriesBurned: 'Calorías Quemadas',
      stepsLabel: 'Pasos',
      liveAdaptations: 'Adaptaciones IA en Vivo',
      todaySummary: '🎯 Resumen Adaptativo de Hoy',
      allAdjusted: '⚡ Todos los ajustes de comidas aplicados automáticamente',
      privacyTitle: 'Privacidad Primero',
      privacyText: 'Los datos de salud están cifrados de extremo a extremo y procesados en el dispositivo. Solo se usan insights agregados para la planificación de comidas. Tú controlas qué datos compartir.',
    },
    kitchenSetup: {
      badge: 'Configuración de Cocina',
      heading: 'Configura tu',
      headingAccent: 'cocina inteligente',
      subheading: 'Instala cámaras en tu nevera, despensa y donde almacenes comestibles. Usa nuestras cámaras asociadas o conecta las que ya tienes.',
      setupSteps: [
        { title: 'Elige tu Cámara', desc: 'Compra a nuestros socios o usa la existente' },
        { title: 'Selecciona Ubicaciones', desc: 'Dónde colocar cámaras en tu cocina' },
        { title: 'Posicionar y Montar', desc: 'Guía 3D para cobertura óptima' },
        { title: 'Conectar a Culina', desc: 'Emparejamiento WiFi y calibración IA' },
        { title: 'Comenzar el Rastreo', desc: 'La IA empieza a aprender tu cocina' },
      ],
      doYouHaveCamera: '¿Ya tienes una cámara?',
      cameraSubtitle: 'Cualquier cámara WiFi funciona con Culina. O consigue una de nuestros socios recomendados.',
      useExisting: 'Usar mi Cámara Existente',
      useExistingDesc: 'Conecta cualquier cámara WiFi o IP',
      buyPartner: 'Comprar de Marcas Asociadas',
      buyPartnerDesc: 'Cámaras probadas y optimizadas para Culina',
      back: 'Atrás',
      nextStep: 'Siguiente Paso',
      joinWaitlist: 'Unirse a la Lista',
      readyTitle: '¡Tu Cocina Inteligente está Lista! 🎉',
      readySubtitle: 'Culina IA está aprendiendo tu cocina. El reconocimiento de artículos mejora cada día. Espera precisión total en 48 horas.',
    },
    smartOrder: {
      badge: 'Pedido Automático Inteligente',
      heading: 'Compras que',
      headingAccent: 'se piden solas',
      subheading: 'La IA compara precios entre tiendas, espera las mejores ofertas, revisa tu calendario y entrega solo cuando estás en casa.',
      savedThisMonth: 'Ahorrado Este Mes',
      deliveryCost: 'Costo de Entrega',
      priceComparisons: 'Comparaciones de Precio',
      nextDelivery: 'Próxima Entrega',
      priorityCategories: [
        { label: 'Super Esencial', desc: 'Necesario en 1-2 días — pedido automático inmediato' },
        { label: 'Esencial', desc: 'Necesario en 3-5 días — se agrupa con otros pedidos' },
        { label: 'Necesidad Futura', desc: 'Necesario en 1-2 semanas — espera las mejores ofertas' },
      ],
      optimizationRules: [
        'Entregar solo cuando estés en casa',
        'Agrupar pedidos para ahorrar en envío',
        'Elegir siempre el retailer más barato',
        'Esperar ofertas en artículos no urgentes',
        'Notificar antes del pedido automático',
      ],
      savingsTitle: '💰 Desglose de Ahorros Mensuales',
      totalSaved: 'Total Ahorrado',
    },
    downloadApp: {
      badge: 'App Móvil',
      heading: 'Lleva Culina',
      headingAccent: 'a todas partes',
      subheading: 'Gestiona tu cocina en movimiento. Escanea artículos, obtén recetas, rastrea inventario y deja que la IA maneje tus pedidos — todo desde tu teléfono.',
      comingSoon: 'Próximamente',
      androidTitle: 'APK Android',
      androidDesc: 'Descarga directa, sin Play Store',
      iosTitle: 'App iOS',
      iosDesc: 'Disponible en el App Store',
      notifyMe: 'Notificarme Cuando Esté Lista',
      features: ['Inventario en tiempo real', 'Sugerencias de recetas IA', 'Escaneo de códigos de barras', 'Pedido inteligente de compras', 'Seguimiento nutricional', 'Sync smartwatch', 'Modo sin conexión'],
      apkNote: 'El APK estará disponible para descarga directa aquí. ¡Únete a la lista de espera arriba para ser notificado! 📱',
    },
  },
};

const de: Translations = {
  nav: {
    features: 'Funktionen',
    howItWorks: 'Wie es Funktioniert',
    wearable: 'Wearable',
    kitchenSetup: 'Meine Küche',
    smartOrder: 'Intelligente Bestellung',
    dashboard: 'Dashboard',
    joinWaitlist: 'Warteliste beitreten',
  },
  hero: {
    badge: 'KI-gestützte Küchenintelligenz — Kameras + Smartwatch + KI',
    headline1: 'Deine Küche',
    headline2: 'läuft von selbst.',
    headlineAccent: 'Du isst einfach.',
    subheadline:
      'Culina installiert Kameras in deinen Kühlschrank und deine Speisekammer, um jeden Artikel zu sehen. Es verbindet sich mit deiner Smartwatch, um deine Aktivität zu kennen. Dann plant KI Mahlzeiten, verfolgt Ernährung und bestellt Lebensmittel — alles automatisch.',
    joinWaitlist: 'Warteliste beitreten — Kostenlos',
    seeHowItWorks: 'Wie es Funktioniert',
    stat1Label: 'Weniger Lebensmittelverschwendung',
    stat2Label: 'Gespart pro Woche',
    stat3Label: 'Monatliche Ersparnisse',
    stat4Label: 'Gesundheits-Sync',
    step1: 'Kameras sehen\ndeine Lebensmittel',
    step2: 'Uhr verfolgt\ndeine Gesundheit',
    step3: 'KI plant\ndeine Mahlzeiten',
    step4: 'Du kochst\nund genießt',
    step5: "Bestellt automatisch\nwas fehlt",
  },
  waitlist: {
    title: 'Tritt der',
    titleAccent: 'Culina-Warteliste bei',
    subtitle:
      'Sei einer der Ersten, die die autonome Küche erleben. Frühe Mitglieder erhalten 3 Monate Premium kostenlos + Prioritätszugang.',
    step: 'Schritt',
    of: 'von',
    q1: {
      question: 'Wie oft stresst es dich, was du kochen sollst?',
      options: ['Jeden Tag', 'Ein paar Mal pro Woche', 'Selten', 'Nie'],
    },
    q2: {
      question: 'Was ist deine größte Frustration in der Küche?',
      options: [
        'Lebensmittelverschwendung',
        'Gesundheitsziele nicht erreichen',
        'Einkaufen & Budget',
        'Zeit für Mahlzeitenplanung',
      ],
    },
    q3: {
      question: 'Wie würdest du dich beschreiben?',
      options: [
        'Vielbeschäftigter Elternteil / Familienkoch',
        'Fitness- & Gesundheitsorientiert',
        'Umweltbewusst & nachhaltig',
        'Junger Berufstätiger / Student',
      ],
    },
    q4: {
      question: 'Wie viel würdest du für vollautomatische Mahlzeitenplanung zahlen?',
      options: ['Nichts, ich möchte es kostenlos', '3–5€ / Monat', '7–10€ / Monat', '12€+ / Monat'],
    },
    emailStep: {
      title: 'Fast geschafft! Wie lautet deine E-Mail?',
      placeholder: 'Deine E-Mail-Adresse',
      submit: 'Warteliste beitreten',
      privacy: 'Kein Spam, niemals. Wir schreiben dir nur über Culina-Launches.',
    },
    success: {
      title: 'Du bist dabei! 🎉',
      message:
        'Willkommen in der Culina-Familie. Wir melden uns, sobald der Early Access bereit ist. Du erhältst 3 Monate Premium kostenlos als Early Adopter.',
      position: 'auf der Warteliste',
    },
  },
  footer: {
    tagline:
      'Die weltweit erste autonome Küchenintelligenz-Plattform. Hör auf, deine Küche zu verwalten. Lass sie dich verwalten.',
    product: 'Produkt',
    company: 'Unternehmen',
    legal: 'Rechtliches',
    copyright: '© 2025 Culina. Alle Rechte vorbehalten.',
    madeWith: 'Gemacht mit 💚 in Italien · Powered by AI',
    productLinks: ['Funktionen', 'Wie es Funktioniert', 'Kücheneinrichtung', 'Roadmap'],
    companyLinks: ['Über Uns', 'Karriere', 'Blog', 'Presse'],
    legalLinks: ['Datenschutzrichtlinie', 'Nutzungsbedingungen', 'Cookie-Richtlinie', 'DSGVO', 'Kontakt'],
  },
  sections: {
    features: {
      badge: 'Produktfunktionen',
      heading: 'Alles, was deine Küche',
      headingAccent: 'tun sollte',
      subheading: 'Kameras überwachen dein Essen. Deine Uhr verfolgt deinen Körper. KI erledigt den Rest. Sechs intelligente Module, die deine Küche zu einem automatischen System machen.',
      cards: [
        { title: 'Inventar-Intelligenz', description: 'Kameras in deinem Kühlschrank, Gefrierschrank und Vorratsschrank verfolgen jeden Artikel automatisch. Culina sieht, was du hast, zählt Mengen und kennt Ablaufdaten — ohne manuelle Eingabe.', tag: 'Kern' },
        { title: 'Smartwatch Gesundheits-Sync', description: 'Verbinde deine Apple Watch, Samsung Galaxy Watch, Garmin oder Fitbit. Culina liest verbrannte Kalorien, Herzfrequenz, Schlaf und Aktivität — und passt deine Mahlzeiten in Echtzeit an.', tag: 'Neu' },
        { title: 'Personalisierte KI-Mahlzeiten', description: 'Eine KI, die deine Geschmäcker, Gesundheitsziele, Küchenzustand UND Aktivitätslevel kennt. Mahlzeiten, die perfekt zu deinen Körperbedürfnissen passen — automatisch.', tag: 'KI' },
        { title: 'Zero-Waste-Motor', description: 'Verbraucht zuerst ablaufende Artikel, warnt dich bevor Essen schlecht wird und schlägt "Aufbrauchen"-Rezepte vor. Unsere Nutzer verschwenden 40% weniger Essen und sparen über €120/Monat.', tag: 'Nachhaltigkeit' },
        { title: 'Auto-Lebensmittelbestellung', description: 'Culina vergleicht Preise bei 5+ Einzelhändlern, wartet auf Angebote für nicht dringende Artikel, prüft deinen Kalender und bestellt automatisch. Du genehmigst mit einem Tap.', tag: 'Smart Order' },
        { title: 'Vollständiges Analyse-Dashboard', description: 'Verfolge Ausgaben, Ernährung, Verschwendung, Makros und Gesundheitstrends in einem Dashboard. Wöchentliche Berichte zeigen gesparte Gelder, verhinderte Verschwendung und Ernährungsadhärenz.', tag: 'Analyse' },
      ],
    },
    howItWorks: {
      badge: 'Wie es Funktioniert',
      heading: 'Vom Chaos zur',
      headingAccent: 'Autonomie',
      subheading: 'Culina einrichten dauert weniger als 15 Minuten. Ab dem ersten Tag arbeitet deine Küche für dich — nicht umgekehrt.',
      stepLabel: 'Schritt',
      steps: [
        { title: 'Alles Scannen & Verfolgen', description: 'Richte deine Kamera auf den Kühlschrank, scanne Barcodes oder sage Culina einfach, was du gekauft hast. Die KI identifiziert Artikel, schätzt Mengen und verfolgt Ablaufdaten.', features: ['Barcode-Scanning für verpackte Artikel', 'KI-Kameraerkennung für Obst, Gemüse & Schüttgut', 'Spracheingabe ("Ich habe 2 kg Hühnchen gekauft")', 'Mehrere Orte: Kühlschrank, Tiefkühl, Vorratsschrank, Gewürzregal'] },
        { title: 'KI Plant deine Mahlzeiten', description: 'Unser Ernährungs-LLM erstellt personalisierte wöchentliche Mahlzeitenpläne basierend auf dem, was du hast, deinen Ernährungszielen, Geschmackspräferenzen und Budget.', features: ['Verbraucht zuerst ablaufende Artikel (Zero Waste)', 'Respektiert Allergien, Ziele & Präferenzen', 'Verwaltet mehrere Haushaltsmitglieder', 'Passt sich in Echtzeit an Planänderungen an'] },
        { title: 'Fehlende Artikel Auto-Bestellen', description: 'Culina identifiziert genau, was du brauchst, vergleicht Preise bei lokalen Einzelhändlern und bestellt für dich — oder präsentiert einen Ein-Tap-Genehmigungskorb.', features: ['Intelligenter Preisvergleich bei Einzelhändlern', 'Schwellenwert-basierte Auto-Nachfüllung', 'Markenaustausch-Präferenzen', 'Flexible Genehmigung: Voll-Auto bis Ein-Tap-Bestätigung'] },
        { title: 'Deine Wirkung Verfolgen', description: 'Sieh wöchentliche Berichte über gesparte Gelder, verhinderte Lebensmittelverschwendung, reduzierten CO₂-Fußabdruck und Ernährungsadhärenz. Greifbarer Beweis, dass deine Küche klüger arbeitet.', features: ['Gesparte Gelder vs. vorherige Ausgaben', 'Kg verhinderte Lebensmittelverschwendung', 'Vermiedene CO₂-Emissionen', '% Ernährungszieladhärenz'] },
      ],
    },
    productDemo: {
      badge: 'Live-Dashboard',
      heading: 'Deine Küche,',
      headingAccent: 'vollständig intelligent',
      subheading: 'Echtzeit-Analysen, KI-Vorhersagen, Ernährungsüberwachung und Kostenoptimierung — ein wunderschönes Dashboard.',
      tabs: ['Übersicht', 'Analysen', 'Ernährung', 'KI-Vorhersagen'],
      aiActive: 'KI Aktiv',
      useTheseFirst: '⚠️ Diese Zuerst Verwenden',
      tonightsAIPick: '🍽️ KI-Wahl für Heute Abend',
      startCookingGuide: 'Koch-Guide Starten',
      weeklyBudget: '💳 Wochenbudget',
      underBudget: 'unter Budget diese Woche 🎉',
      groceries: 'Lebensmittel',
      diningOut: 'Essen Gehen',
      delivery: 'Lieferung',
      itemsTracked: 'Verfolgte Artikel',
      expiringSoon: 'Läuft Bald Ab',
      moneySaved: 'Gesparte Gelder',
      wastePrevention: 'Verschwendungsprävention',
    },
    wearable: {
      badge: 'Wearable-Integration',
      heading: 'Dein Körper sagt Culina',
      headingAccent: 'was zu kochen ist',
      subheading: 'Verbinde deine Smartwatch. Culina liest verbrannte Kalorien, Herzfrequenz, Schlafqualität und Aktivitätslevel — und passt deine Mahlzeiten in Echtzeit an.',
      connected: 'VERBUNDEN',
      connectBtn: '{brand} Watch Verbinden',
      howItWorksTitle: 'Wie es Funktioniert',
      howItWorksSteps: [
        'Uhr sendet Gesundheitsdaten in Echtzeit an Culina',
        'KI analysiert Kalorien, Schlaf, Herzfrequenz & Aktivität',
        'Mahlzeitenplan passt Portionen & Nährstoffe automatisch an',
        'Du erhältst perfekt optimierte Mahlzeiten — automatisch',
      ],
      weeklyActivity: 'Wöchentliche Aktivität vs. Mahlzeitenanpassung',
      thisWeek: 'Diese Woche',
      caloriesBurned: 'Verbrannte Kalorien',
      stepsLabel: 'Schritte',
      liveAdaptations: 'Live KI-Mahlzeitenanpassungen',
      todaySummary: '🎯 Heutiges Adaptives Zusammenfassung',
      allAdjusted: '⚡ Alle Mahlzeitenanpassungen automatisch angewendet',
      privacyTitle: 'Datenschutz Zuerst',
      privacyText: 'Gesundheitsdaten werden Ende-zu-Ende verschlüsselt und auf dem Gerät verarbeitet. Nur aggregierte Einblicke werden für die Mahlzeitenplanung genutzt. Du kontrollierst, welche Daten geteilt werden.',
    },
    kitchenSetup: {
      badge: 'Kücheneinrichtung',
      heading: 'Richte deine',
      headingAccent: 'smarte Küche ein',
      subheading: 'Installiere Kameras in deinem Kühlschrank, Vorratsschrank und überall wo du Lebensmittel lagerst. Nutze unsere Partner-Kameras oder verbinde deine vorhandenen.',
      setupSteps: [
        { title: 'Kamera Wählen', desc: 'Bei Partnern kaufen oder vorhandene verwenden' },
        { title: 'Standorte Auswählen', desc: 'Wo Kameras in der Küche platzieren' },
        { title: 'Positionieren & Montieren', desc: '3D-geführte Platzierung für optimale Abdeckung' },
        { title: 'Mit Culina Verbinden', desc: 'WLAN-Kopplung und KI-Kalibrierung' },
        { title: 'Tracking Starten', desc: 'KI beginnt deine Küche zu lernen' },
      ],
      doYouHaveCamera: 'Hast du bereits eine Kamera?',
      cameraSubtitle: 'Jede WLAN-Kamera funktioniert mit Culina. Oder hol dir eine von unseren empfohlenen Partnern.',
      useExisting: 'Meine Vorhandene Kamera Verwenden',
      useExistingDesc: 'Jede WLAN- oder IP-Kamera verbinden',
      buyPartner: 'Bei Partner-Marken Kaufen',
      buyPartnerDesc: 'Für Culina getestete und optimierte Kameras',
      back: 'Zurück',
      nextStep: 'Nächster Schritt',
      joinWaitlist: 'Warteliste Beitreten',
      readyTitle: 'Deine Smarte Küche ist Bereit! 🎉',
      readySubtitle: 'Culina KI lernt jetzt deine Küche. Die Artikelerkennung verbessert sich täglich. Erwarte volle Genauigkeit innerhalb von 48 Stunden.',
    },
    smartOrder: {
      badge: 'Intelligente Auto-Bestellung',
      heading: 'Lebensmittel, die sich',
      headingAccent: 'selbst bestellen',
      subheading: 'KI vergleicht Preise bei Einzelhändlern, wartet auf die besten Angebote, prüft deinen Kalender und liefert nur, wenn du zu Hause bist.',
      savedThisMonth: 'Diesen Monat Gespart',
      deliveryCost: 'Lieferkosten',
      priceComparisons: 'Preisvergleiche',
      nextDelivery: 'Nächste Lieferung',
      priorityCategories: [
        { label: 'Super Wichtig', desc: 'In 1-2 Tagen nötig — sofortige automatische Bestellung' },
        { label: 'Wichtig', desc: 'Innerhalb 3-5 Tagen nötig — wird mit anderen Bestellungen gebündelt' },
        { label: 'Zukünftiger Bedarf', desc: 'In 1-2 Wochen nötig — wartet auf beste Angebote' },
      ],
      optimizationRules: [
        'Nur liefern, wenn du zu Hause bist',
        'Bestellungen bündeln um Lieferung zu sparen',
        'Immer günstigsten Händler wählen',
        'Bei nicht dringenden Artikeln auf Angebote warten',
        'Vor Auto-Bestellung benachrichtigen',
      ],
      savingsTitle: '💰 Monatliche Ersparnis-Aufschlüsselung',
      totalSaved: 'Gesamt Gespart',
    },
    downloadApp: {
      badge: 'Mobile App',
      heading: 'Nimm Culina',
      headingAccent: 'überall hin mit',
      subheading: 'Verwalte deine Küche unterwegs. Scanne Artikel, erhalte Rezepte, verfolge Inventar und lass KI deine Einkäufe verwalten — alles vom Handy.',
      comingSoon: 'Demnächst',
      androidTitle: 'Android APK',
      androidDesc: 'Direkter Download, kein Play Store nötig',
      iosTitle: 'iOS App',
      iosDesc: 'Im App Store erhältlich',
      notifyMe: 'Benachrichtige mich, wenn fertig',
      features: ['Echtzeit-Inventar', 'KI-Rezeptvorschläge', 'Barcode-Scanning', 'Intelligente Lebensmittelbestellung', 'Ernährungsüberwachung', 'Smartwatch-Sync', 'Offline-Modus'],
      apkNote: 'Die APK wird hier zum direkten Download verfügbar sein. Trag dich oben in die Warteliste ein, um benachrichtigt zu werden! 📱',
    },
  },
};

const pt: Translations = {
  nav: {
    features: 'Funcionalidades',
    howItWorks: 'Como Funciona',
    wearable: 'Wearable',
    kitchenSetup: 'Minha Cozinha',
    smartOrder: 'Pedido Inteligente',
    dashboard: 'Painel',
    joinWaitlist: 'Entrar na Lista',
  },
  hero: {
    badge: 'Inteligência Artificial para a Cozinha — Câmeras + Smartwatch + IA',
    headline1: 'Sua cozinha',
    headline2: 'se gerencia sozinha.',
    headlineAccent: 'Você só come.',
    subheadline:
      'Culina instala câmeras na sua geladeira e despensa para ver cada item que você tem. Conecta-se ao seu smartwatch para saber quão ativo você é. Depois a IA planeja refeições, rastreia nutrição e pede compras — tudo automaticamente.',
    joinWaitlist: 'Entrar na Lista — É Grátis',
    seeHowItWorks: 'Ver Como Funciona',
    stat1Label: 'Menos Desperdício',
    stat2Label: 'Economizadas por Semana',
    stat3Label: 'Economia Mensal',
    stat4Label: 'Monitoramento de Saúde',
    step1: 'Câmeras veem\nsua comida',
    step2: 'Relógio monitora\nsua saúde',
    step3: 'IA planeja\nsuas refeições',
    step4: 'Você cozinha\ne aprecia',
    step5: "Pede automaticamente\no que falta",
  },
  waitlist: {
    title: 'Participe da',
    titleAccent: 'Lista Culina',
    subtitle:
      'Seja um dos primeiros a vivenciar a cozinha autônoma. Os primeiros membros recebem 3 meses de Premium grátis + acesso prioritário.',
    step: 'Etapa',
    of: 'de',
    q1: {
      question: 'Com que frequência você se estressa com o que cozinhar?',
      options: ['Todo dia', 'Algumas vezes por semana', 'Raramente', 'Nunca'],
    },
    q2: {
      question: 'Qual é a sua maior frustração na cozinha?',
      options: [
        'Desperdício de alimentos',
        'Não atingir metas de saúde',
        'Compras e orçamento',
        'Tempo planejando refeições',
      ],
    },
    q3: {
      question: 'Como você se descreveria?',
      options: [
        'Pai/mãe ocupado / chef familiar',
        'Apaixonado por fitness e saúde',
        'Consciente com o meio ambiente',
        'Jovem profissional / estudante',
      ],
    },
    q4: {
      question: 'Quanto você pagaria por planejamento automático de refeições?',
      options: ['Nada, quero de graça', '3–5€ / mês', '7–10€ / mês', '12€+ / mês'],
    },
    emailStep: {
      title: 'Quase lá! Qual é o seu email?',
      placeholder: 'Seu endereço de email',
      submit: 'Entrar na Lista',
      privacy: 'Sem spam, nunca. Só enviaremos emails sobre os lançamentos da Culina.',
    },
    success: {
      title: 'Você está dentro! 🎉',
      message:
        'Bem-vindo à família Culina. Entraremos em contato assim que o acesso antecipado estiver pronto. Você receberá 3 meses de Premium grátis como early adopter.',
      position: 'na lista de espera',
    },
  },
  footer: {
    tagline:
      'A primeira plataforma de inteligência culinária autônoma do mundo. Pare de gerenciar sua cozinha. Deixe-a gerenciar você.',
    product: 'Produto',
    company: 'Empresa',
    legal: 'Legal',
    copyright: '© 2025 Culina. Todos os direitos reservados.',
    madeWith: 'Feito com 💚 na Itália · Powered by AI',
    productLinks: ['Funcionalidades', 'Como Funciona', 'Configuração da Cozinha', 'Roteiro'],
    companyLinks: ['Sobre Nós', 'Carreiras', 'Blog', 'Imprensa'],
    legalLinks: ['Política de Privacidade', 'Termos de Serviço', 'Política de Cookies', 'GDPR', 'Contato'],
  },
  sections: {
    features: {
      badge: 'Funcionalidades do Produto',
      heading: 'Tudo que sua cozinha',
      headingAccent: 'deveria fazer',
      subheading: 'As câmeras vigiam sua comida. Seu relógio monitora seu corpo. A IA faz o resto. Seis módulos inteligentes que transformam sua cozinha em um sistema autônomo.',
      cards: [
        { title: 'Inteligência de Inventário', description: 'Câmeras na sua geladeira, freezer e despensa rastreiam cada item automaticamente. Culina vê o que você tem, conta quantidades e conhece as datas de validade — sem entrada manual.', tag: 'Core' },
        { title: 'Sync de Saúde Smartwatch', description: 'Conecte seu Apple Watch, Samsung Galaxy Watch, Garmin ou Fitbit. Culina lê calorias queimadas, frequência cardíaca, sono e atividade — e ajusta suas refeições em tempo real.', tag: 'Novo' },
        { title: 'Refeições IA Personalizadas', description: 'Uma IA que conhece seus gostos, objetivos de saúde, o que há na sua cozinha E o quão ativo foi seu dia. Refeições perfeitamente adaptadas às necessidades do seu corpo — automaticamente.', tag: 'IA' },
        { title: 'Motor Zero Desperdício', description: 'Usa primeiro os itens prestes a vencer, alerta antes da comida estragar e sugere receitas "aproveite tudo". Nossos usuários desperdiçam 40% menos e economizam mais de €120/mês.', tag: 'Sustentabilidade' },
        { title: 'Pedido Automático de Compras', description: 'Culina compara preços em 5+ varejistas, espera promoções para itens não urgentes, verifica seu calendário e faz pedidos automaticamente. Você aprova com um toque.', tag: 'Smart Order' },
        { title: 'Painel de Análise Completo', description: 'Rastreie gastos, nutrição, desperdício, macros e tendências de saúde em um lindo painel. Relatórios semanais mostram dinheiro economizado, desperdício evitado e aderência nutricional.', tag: 'Análise' },
      ],
    },
    howItWorks: {
      badge: 'Como Funciona',
      heading: 'Do caos ao',
      headingAccent: 'autônomo',
      subheading: 'Configurar o Culina leva menos de 15 minutos. Desde o primeiro dia, sua cozinha trabalha para você — não o contrário.',
      stepLabel: 'Etapa',
      steps: [
        { title: 'Escaneie e Rastreie Tudo', description: 'Aponte sua câmera para a geladeira, escaneie códigos de barras ou simplesmente diga ao Culina o que comprou. A IA identifica itens, estima quantidades e rastreia datas de validade.', features: ['Escaneamento de código de barras para produtos embalados', 'Reconhecimento IA para produtos frescos e a granel', 'Entrada de voz ("Comprei 2 kg de frango")', 'Multi-local: geladeira, freezer, despensa, porta-temperos'] },
        { title: 'A IA Planeja suas Refeições', description: 'Nosso LLM de Nutrição cria planos de refeições semanais personalizados com base no que você já tem, seus objetivos dietéticos, preferências de sabor e orçamento.', features: ['Usa primeiro os itens prestes a vencer (zero desperdício)', 'Respeita alergias, objetivos e preferências', 'Gerencia múltiplos membros do lar', 'Adapta-se em tempo real às mudanças do plano'] },
        { title: 'Pedir Automaticamente o que Falta', description: 'Culina identifica exatamente o que você precisa, compara preços em varejistas locais e faz o pedido por você — ou apresenta um carrinho para aprovar com um toque.', features: ['Comparação inteligente de preços entre varejistas', 'Reposição automática baseada em limites', 'Preferências de substituição de marca', 'Aprovação flexível: totalmente automático ou confirmação com um toque'] },
        { title: 'Rastreie seu Impacto', description: 'Veja relatórios semanais com dinheiro economizado, desperdício evitado, pegada de carbono reduzida e aderência nutricional. Prova tangível de que sua cozinha está mais inteligente.', features: ['Dinheiro economizado vs. gastos anteriores', 'Kg de desperdício alimentar evitado', 'Emissões de carbono evitadas', '% de aderência a objetivos nutricionais'] },
      ],
    },
    productDemo: {
      badge: 'Painel ao Vivo',
      heading: 'Sua cozinha,',
      headingAccent: 'totalmente inteligente',
      subheading: 'Análises em tempo real, previsões IA, acompanhamento nutricional e otimização de custos — um único e lindo painel.',
      tabs: ['Visão Geral', 'Análises', 'Nutrição', 'Previsões IA'],
      aiActive: 'IA Ativa',
      useTheseFirst: '⚠️ Use Estes Primeiro',
      tonightsAIPick: '🍽️ Escolha IA de Hoje à Noite',
      startCookingGuide: 'Iniciar Guia de Cozinha',
      weeklyBudget: '💳 Orçamento Semanal',
      underBudget: 'abaixo do orçamento esta semana 🎉',
      groceries: 'Compras',
      diningOut: 'Restaurantes',
      delivery: 'Entrega',
      itemsTracked: 'Itens Rastreados',
      expiringSoon: 'Vencendo em Breve',
      moneySaved: 'Dinheiro Economizado',
      wastePrevention: 'Prevenção de Desperdício',
    },
    wearable: {
      badge: 'Integração Wearable',
      heading: 'Seu corpo diz ao Culina',
      headingAccent: 'o que cozinhar',
      subheading: 'Conecte seu smartwatch. Culina lê calorias queimadas, frequência cardíaca, qualidade do sono e nível de atividade — depois adapta suas refeições em tempo real.',
      connected: 'CONECTADO',
      connectBtn: 'Conectar {brand}',
      howItWorksTitle: 'Como Funciona',
      howItWorksSteps: [
        'Relógio envia dados de saúde ao Culina em tempo real',
        'IA analisa calorias, sono, frequência cardíaca e atividade',
        'Plano de refeições ajusta automaticamente porções e nutrientes',
        'Você recebe refeições perfeitamente otimizadas — automaticamente',
      ],
      weeklyActivity: 'Atividade Semanal vs Ajuste de Refeições',
      thisWeek: 'Esta semana',
      caloriesBurned: 'Calorias Queimadas',
      stepsLabel: 'Passos',
      liveAdaptations: 'Adaptações IA em Tempo Real',
      todaySummary: '🎯 Resumo Adaptativo de Hoje',
      allAdjusted: '⚡ Todos os ajustes de refeições aplicados automaticamente',
      privacyTitle: 'Privacidade em Primeiro Lugar',
      privacyText: 'Dados de saúde são criptografados de ponta a ponta e processados no dispositivo. Apenas insights agregados são usados para planejamento de refeições. Você controla quais dados compartilhar.',
    },
    kitchenSetup: {
      badge: 'Configuração da Cozinha',
      heading: 'Configure sua',
      headingAccent: 'cozinha inteligente',
      subheading: 'Instale câmeras na geladeira, despensa e onde quer que você armazene mantimentos. Use nossas câmeras parceiras ou conecte as suas já existentes.',
      setupSteps: [
        { title: 'Escolher sua Câmera', desc: 'Compre de parceiros ou use a existente' },
        { title: 'Selecionar Localizações', desc: 'Onde colocar câmeras na sua cozinha' },
        { title: 'Posicionar e Montar', desc: 'Guia 3D para cobertura ideal' },
        { title: 'Conectar ao Culina', desc: 'Pareamento WiFi e calibração IA' },
        { title: 'Iniciar Rastreamento', desc: 'IA começa a aprender sua cozinha' },
      ],
      doYouHaveCamera: 'Você já tem uma câmera?',
      cameraSubtitle: 'Qualquer câmera WiFi funciona com o Culina. Ou obtenha uma dos nossos parceiros recomendados.',
      useExisting: 'Usar Minha Câmera Existente',
      useExistingDesc: 'Conecte qualquer câmera WiFi ou IP',
      buyPartner: 'Comprar de Marcas Parceiras',
      buyPartnerDesc: 'Câmeras testadas e otimizadas para o Culina',
      back: 'Voltar',
      nextStep: 'Próxima Etapa',
      joinWaitlist: 'Entrar na Lista',
      readyTitle: 'Sua Cozinha Inteligente está Pronta! 🎉',
      readySubtitle: 'O Culina IA está aprendendo sua cozinha. O reconhecimento de itens melhora a cada dia. Espere precisão total em 48 horas.',
    },
    smartOrder: {
      badge: 'Pedido Automático Inteligente',
      heading: 'Compras que',
      headingAccent: 'se pedem sozinhas',
      subheading: 'A IA compara preços entre varejistas, espera as melhores ofertas, verifica seu calendário e entrega apenas quando você está em casa.',
      savedThisMonth: 'Economizado Este Mês',
      deliveryCost: 'Custo de Entrega',
      priceComparisons: 'Comparações de Preço',
      nextDelivery: 'Próxima Entrega',
      priorityCategories: [
        { label: 'Super Essencial', desc: 'Necessário em 1-2 dias — pedido automático imediato' },
        { label: 'Essencial', desc: 'Necessário em 3-5 dias — agrupado com outros pedidos' },
        { label: 'Necessidade Futura', desc: 'Necessário em 1-2 semanas — aguarda as melhores ofertas' },
      ],
      optimizationRules: [
        'Entregar apenas quando estiver em casa',
        'Agrupar pedidos para economizar na entrega',
        'Sempre escolher o varejista mais barato',
        'Aguardar promoções para itens não urgentes',
        'Notificar antes do pedido automático',
      ],
      savingsTitle: '💰 Detalhamento de Economias Mensais',
      totalSaved: 'Total Economizado',
    },
    downloadApp: {
      badge: 'App Mobile',
      heading: 'Leve o Culina',
      headingAccent: 'para todo lugar',
      subheading: 'Gerencie sua cozinha em movimento. Escaneie itens, obtenha receitas, rastreie inventário e deixe a IA cuidar das suas compras — tudo pelo celular.',
      comingSoon: 'Em Breve',
      androidTitle: 'APK Android',
      androidDesc: 'Download direto, sem Play Store',
      iosTitle: 'App iOS',
      iosDesc: 'Disponível na App Store',
      notifyMe: 'Me Avisar Quando Estiver Pronto',
      features: ['Inventário em tempo real', 'Sugestões de receitas IA', 'Escaneamento de código de barras', 'Pedido inteligente de compras', 'Acompanhamento nutricional', 'Sync smartwatch', 'Modo offline'],
      apkNote: 'O APK estará disponível para download direto aqui. Entre na lista de espera acima para ser notificado! 📱',
    },
  },
};

export const translations: Record<Language, Translations> = { en, it, fr, es, de, pt };

export function getTranslation(lang: Language): Translations {
  return translations[lang] ?? translations.en;
}
