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
      question: 'How often do you stress about deciding what to cook?',
      options: ['Every day', 'A few times a week', 'Rarely', 'Never'],
    },
    q2: {
      question: "What's your biggest kitchen frustration?",
      options: [
        'Food waste & spoilage',
        'Not hitting health goals',
        'Grocery shopping & budget',
        'Time spent planning meals',
      ],
    },
    q3: {
      question: 'What best describes you?',
      options: [
        'Busy parent / family chef',
        'Fitness & health focused',
        'Eco & sustainability minded',
        'Young professional / student',
      ],
    },
    q4: {
      question: 'How much would you pay for fully automated meal planning?',
      options: ["Nothing, I'd want it free", '€3–5 / month', '€7–10 / month', '€12+ / month'],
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
};

export const translations: Record<Language, Translations> = { en, it, fr, es, de, pt };

export function getTranslation(lang: Language): Translations {
  return translations[lang] ?? translations.en;
}
