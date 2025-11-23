"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Hammer, Utensils, Scale, MessageSquare, CheckCircle, ArrowRight, Zap, Shield, User, Phone, Mail, Cpu, Terminal, Layout, ChefHat, Clock, ArrowUpRight, HardHat, Ruler, Loader2, Check, X, Lock } from 'lucide-react';

// --- KONFIGURACJA FORMULARZA ---
// Twój klucz jest już wpisany poniżej:
const WEB3FORMS_ACCESS_KEY = "600baa8e-0056-4ed1-a020-e1d21b085ccc"; 

// --- SŁOWNIK TŁUMACZEŃ ---
const translations = {
  en: {
    hero: {
      badges: ["Fast websites in 48h", "Full Automation", "AI Support 24/7", "Premium Design"],
      titleStart: "Your Business.",
      titleEnd: "Reinvented.",
      subtitle: "We don't just build websites. We build autonomous sales machines powered by next-gen AI.",
      ctaPortfolio: "See Live Demos",
      ctaQuote: "Get Quote"
    },
    about: {
      badge: "THE VISION",
      title: "Code. Design. Intelligence.",
      p1: "We are moving away from the era of static business cards. Today, a website must be an active organism.",
      p2: "I am a developer who replaces marketing departments with algorithms. My goal is simple: **Maximum effect, minimum time.**",
      p3: "No corporate talk. Just pure performance and futuristic aesthetics that leave your competition in the digital stone age.",
      stat1: "Performance",
      stat2: "Uptime"
    },
    portfolio: {
      title: "Live Capabilities",
      subtitle: "Interact with the simulation below. Real code, rendering in real-time.",
      btnDetails: "Order This System"
    },
    chat: {
      title: "Neural",
      titleHighlight: "Network.",
      desc: "Test our proprietary AI model simulation. It handles inquiries faster than any human employee.",
      placeholder: "Ask the AI...",
      botName: "Core System",
      status: "Online"
    },
    pricing: {
      title: "System Access",
      subtitle: "Select your deployment tier to initialize.",
      oneTime: "/ one-time"
    },
    form: {
      title: "Initialize Project",
      subtitle: "Submit your data. System will respond within 24h.",
      selected: "Target Module:",
      name: "Identity",
      email: "Comms Channel",
      phone: "Link (Optional)",
      msg: "Parameters",
      btn: "Execute",
      terms: "I accept the Terms & Conditions (50/50 payment).",
      footer: "Encrypted transmission.",
      success: "Transmission Successful. Stand by for contact.",
      error: "Transmission Error. Please try again."
    },
    footer: {
      contactTitle: "Connect",
      rights: "WebFlow Future. All systems nominal."
    },
    terms: {
      link: "Terms & Conditions",
      title: "PROTOCOL v1.0",
      content: [
        { t: "1. Payments", d: "Work begins after a non-refundable 50% deposit. The remaining 50% is due after project acceptance, before code handover." },
        { t: "2. Timeline", d: "Standard delivery time is 48-72h from receiving all materials. Delays in client communication may extend this period." },
        { t: "3. Revisions", d: "The price includes 2 rounds of revisions. Structural layout changes after approval are subject to additional fees." },
        { t: "4. AI Chatbot", d: "The included chatbot is a demo or basic integration. Full, unlimited AI usage may require external subscription fees." },
        { t: "5. Copyright", d: "Full copyright transfers to the Client upon 100% payment completion." }
      ],
      close: "CLOSE PROTOCOL"
    }
  },
  de: {
    hero: {
      badges: ["Schnelle Webseiten in 48h", "Volle Automatisierung", "KI-Support 24/7", "Premium Design"],
      titleStart: "Ihr Geschäft.",
      titleEnd: "Neu erfunden.",
      subtitle: "Wir bauen keine Webseiten. Wir bauen autonome Verkaufsmaschinen, angetrieben von Next-Gen KI.",
      ctaPortfolio: "Live-Demos ansehen",
      ctaQuote: "Angebot einholen"
    },
    about: {
      badge: "DIE VISION",
      title: "Code. Design. Intelligenz.",
      p1: "Wir verlassen die Ära statischer Visitenkarten. Heute muss eine Website ein aktiver Organismus sein.",
      p2: "Ich bin ein Entwickler, der Marketingabteilungen durch Algorithmen ersetzt. Mein Ziel ist einfach: **Maximale Wirkung, minimale Zeit.**",
      p3: "Kein Konzern-Gerede. Nur reine Leistung und futuristische Ästhetik, die Ihre Konkurrenz in der digitalen Steinzeit zurücklässt.",
      stat1: "Leistung",
      stat2: "Laufzeit"
    },
    portfolio: {
      title: "Live-Fähigkeiten",
      subtitle: "Interagieren Sie mit der Simulation. Echter Code, in Echtzeit gerendert.",
      btnDetails: "Dieses System bestellen"
    },
    chat: {
      title: "Neuronales",
      titleHighlight: "Netzwerk.",
      desc: "Testen Sie unsere KI-Simulation. Sie bearbeitet Anfragen schneller als jeder menschliche Mitarbeiter.",
      placeholder: "Frag die KI...",
      botName: "Core System",
      status: "Online"
    },
    pricing: {
      title: "Systemzugang",
      subtitle: "Wählen Sie Ihre Stufe.",
      oneTime: "/ einmalig"
    },
    form: {
      title: "Projekt initialisieren",
      subtitle: "Daten übermitteln. System antwortet binnen 24h.",
      selected: "Zielmodul:",
      name: "Identität",
      email: "Komm-Kanal",
      phone: "Link (Optional)",
      msg: "Parameter",
      btn: "Ausführen",
      terms: "Ich akzeptiere die AGB (50/50 Zahlung).",
      footer: "Verschlüsselte Übertragung.",
      success: "Übertragung erfolgreich. Warten Sie auf Kontakt.",
      error: "Übertragungsfehler. Bitte erneut versuchen."
    },
    footer: {
      contactTitle: "Verbinden",
      rights: "WebFlow Future. Alle Systeme nominal."
    },
    terms: {
      link: "AGB & Regeln",
      title: "PROTOKOLL v1.0",
      content: [
        { t: "1. Zahlungen", d: "Die Arbeit beginnt nach einer nicht erstattungsfähigen Anzahlung von 50%. Die restlichen 50% sind nach Projektabnahme fällig." },
        { t: "2. Zeitrahmen", d: "Standardlieferzeit beträgt 48-72h nach Erhalt aller Materialien." },
        { t: "3. Korrekturen", d: "Der Preis beinhaltet 2 Korrekturrunden. Strukturelle Änderungen nach Genehmigung sind kostenpflichtig." },
        { t: "4. KI-Chatbot", d: "Der enthaltene Chatbot ist eine Demo- oder Basisintegration. Unbegrenzte KI-Nutzung kann externe Gebühren erfordern." },
        { t: "5. Urheberrecht", d: "Das volle Urheberrecht geht mit 100%iger Zahlung auf den Kunden über." }
      ],
      close: "PROTOKOLL SCHLIEßEN"
    }
  },
  pl: {
    hero: {
      badges: ["Szybkie strony w 48h", "Pełna Automatyzacja", "AI Support 24/7", "Design Przyszłości"],
      titleStart: "Twój Biznes.",
      titleEnd: "Zredefiniowany.",
      subtitle: "Nie budujemy stron. Budujemy autonomiczne maszyny sprzedażowe napędzane sztuczną inteligencją nowej generacji.",
      ctaPortfolio: "Zobacz Demo Live",
      ctaQuote: "Wycena"
    },
    about: {
      badge: "WIZJA",
      title: "Kod. Design. Inteligencja.",
      p1: "Odchodzimy od ery statycznych wizytówek. Dziś strona musi być żywym organizmem.",
      p2: "Jestem deweloperem, który zastępuje działy marketingu algorytmami. Cel jest prosty: **Maksymalny efekt, minimalny czas.**",
      p3: "Bez korporacyjnego bełkotu. Czysta wydajność i futurystyczna estetyka, która zostawia konkurencję w cyfrowej epoce kamienia.",
      stat1: "Wydajność",
      stat2: "Uptime"
    },
    portfolio: {
      title: "Możliwości Systemu",
      subtitle: "Zobacz symulację poniżej. To prawdziwy kod generowany na żywo. Wybierz branżę, aby przeładować system.",
      btnDetails: "Zamawiam ten system"
    },
    chat: {
      title: "Sieć",
      titleHighlight: "Neuronowa.",
      desc: "Przetestuj symulację naszego modelu AI. Obsługuje zapytania szybciej niż jakikolwiek pracownik.",
      placeholder: "Zapytaj AI...",
      botName: "Core System",
      status: "Online"
    },
    pricing: {
      title: "Dostęp do Systemu",
      subtitle: "Kliknij kartę, aby wybrać poziom wdrożenia.",
      oneTime: "/ jednorazowo"
    },
    form: {
      title: "Inicjalizacja Projektu",
      subtitle: "Prześlij dane. System odpowie w ciągu 24h.",
      selected: "Moduł docelowy:",
      name: "Tożsamość / Imię",
      email: "Email Kontaktowy",
      phone: "Telefon (Opcjonalne)",
      msg: "Dodatkowe informacje",
      btn: "Wykonaj Zlecenie",
      terms: "Akceptuję Regulamin i zasady płatności (50/50).",
      footer: "Transmisja szyfrowana.",
      success: "Wiadomość wysłana. Oczekuj na kontakt mailowy.",
      error: "Błąd transmisji. Spróbuj ponownie."
    },
    footer: {
      contactTitle: "Połącz",
      rights: "WebFlow Future. Systemy sprawne."
    },
    terms: {
      link: "Regulamin & Zasady Współpracy",
      title: "PROTOKÓŁ WSPÓŁPRACY v1.0",
      content: [
        { t: "1. Płatności i Zadatek", d: "Rozpoczęcie prac następuje po zaksięgowaniu bezzwrotnego zadatku w wysokości 50% wartości zlecenia. Pozostałe 50% płatne jest po akceptacji gotowego projektu, przed przekazaniem kodów dostępowych." },
        { t: "2. Czas Realizacji", d: "Standardowy czas realizacji to 48-72h od momentu dostarczenia kompletu materiałów przez Klienta. W przypadku braku kontaktu ze strony Klienta, czas ten może ulec wydłużeniu." },
        { t: "3. Poprawki", d: "W cenie pakietu zawarte są 2 rundy poprawek (zmiany kolorów, tekstów, zdjęć). Zmiany w strukturze strony (tzw. layout) po etapie akceptacji projektu są dodatkowo płatne." },
        { t: "4. AI Chatbot", d: "Dostarczany w pakiecie Chatbot to wersja demonstracyjna lub podstawowa integracja (np. Tawk.to/Chatbase). Pełne, nielimitowane wykorzystanie AI może wiązać się z zewnętrznymi opłatami subskrypcyjnymi operatora AI." },
        { t: "5. Prawa Autorskie", d: "Pełne majątkowe prawa autorskie do strony przechodzą na Klienta w momencie opłacenia 100% wartości zlecenia." }
      ],
      close: "ZAMKNIJ PROTOKÓŁ"
    }
  }
};

// --- KOMPONENTY MINI-STRON ---
const MiniSiteRestaurant = () => (
    <div className="w-full h-full bg-[#0a0a0a] text-amber-50 font-serif flex flex-col relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 scale-105 group-hover:scale-110 transition-transform duration-[3s]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
        <nav className="relative z-10 px-6 py-4 flex justify-between items-center border-b border-white/10 backdrop-blur-sm">
            <span className="text-xl font-bold tracking-widest text-amber-400">LUMIÈRE</span>
            <div className="flex gap-4 text-[10px] uppercase tracking-widest font-sans"><span className="cursor-pointer hover:text-amber-400">Menu</span><span className="cursor-pointer hover:text-amber-400">Story</span></div>
        </nav>
        <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-8">
            <span className="text-amber-500 font-sans text-[9px] uppercase tracking-[0.3em] mb-4">Fine Dining</span>
            <h1 className="text-4xl italic mb-6 leading-tight">Taste the <br/><span className="text-amber-400">Extraordinary</span></h1>
            <button className="px-6 py-2 border border-amber-500 text-amber-500 text-[10px] uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-500">View Menu</button>
        </div>
    </div>
);
const MiniSiteConstruction = () => (
    <div className="w-full h-full bg-white text-slate-900 font-sans flex flex-col relative overflow-hidden">
        <div className="bg-slate-900 text-slate-300 text-[9px] px-4 py-2 flex justify-between"><span>INDUSTRIAL SOLUTIONS</span><span className="text-yellow-400 font-bold">24/7 SERVICE</span></div>
        <header className="px-6 py-4 flex justify-between items-center border-b-4 border-yellow-400"><div className="flex items-center gap-2 font-black text-xl tracking-tighter"><HardHat size={24} className="text-yellow-500 fill-yellow-500"/> CONSTRUCT<span className="text-slate-500">PRO</span></div><button className="bg-slate-900 text-white px-4 py-2 text-[10px] font-bold uppercase">Quote</button></header>
        <div className="flex-1 grid grid-cols-2"><div className="bg-slate-100 p-8 flex flex-col justify-center"><h2 className="text-2xl font-black uppercase leading-none mb-4 text-slate-900">Building <br/>Future</h2><div className="flex gap-2"><span className="w-8 h-8 bg-white border border-slate-200 flex items-center justify-center"><Ruler size={14}/></span></div></div><div className="bg-slate-800 relative"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 grayscale" /></div></div>
    </div>
);
const MiniSiteTech = () => (
    <div className="w-full h-full bg-black text-green-500 font-mono flex flex-col relative overflow-hidden border-[1px] border-green-900/50">
        <div className="absolute inset-0 opacity-20 pointer-events-none text-[8px] leading-3 whitespace-pre overflow-hidden">{Array(40).fill(0).map((_, i) => (<div key={i} className="animate-pulse" style={{ animationDuration: `${Math.random() * 2 + 1}s` }}>{`01 10 01 00 11 01 01 00 10 11 00 01 10 10 01 11 00 10 01`}</div>))}</div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,0,0.05),transparent_70%)]"></div>
        <nav className="p-4 border-b border-green-900/50 flex justify-between items-center relative z-10 bg-black/80 backdrop-blur-sm"><span className="text-lg font-bold flex items-center gap-2"><Cpu size={16}/> CYBER_SYS</span><div className="text-[9px] text-green-700">[ STATUS: OK ]</div></nav>
        <div className="flex-1 flex flex-col justify-center items-start p-8 relative z-10"><h1 className="text-3xl font-bold mb-2 text-white glitch-text">DATA <br/>INTELLIGENCE</h1><button className="px-5 py-2 bg-green-900/20 border border-green-500/50 text-green-400 text-[10px] uppercase">Access Terminal</button></div>
    </div>
);

const PreviewComponent = ({ type }: { type: string }) => {
    switch(type) {
        case 'restauracja': return <MiniSiteRestaurant />;
        case 'budowlanka': return <MiniSiteConstruction />;
        case 'tech': return <MiniSiteTech />;
        default: return <div className="w-full h-full bg-gray-900 flex items-center justify-center text-gray-500 text-xs">System Offline</div>;
    }
};

const getIndustries = (lang: string) => [
  { id: 'restauracja', label: lang === 'de' ? 'Gastro' : 'Gastro', icon: Utensils, description: 'Michelin-style aesthetics, reservation system.' },
  { id: 'budowlanka', label: lang === 'de' ? 'Bau' : lang === 'pl' ? 'Budowlanka' : 'Construction', icon: Hammer, description: 'Solid portfolio display, lead forms.' },
  { id: 'tech', label: 'Cyber/Tech', icon: Cpu, description: 'Terminal aesthetics, SaaS optimization.' },
];

const getPricing = (lang: string) => [
    { name: 'Core', price: '250€', icon: Terminal, description: 'Essential web presence.', features: ['One-Page App', 'Responsive', 'Basic AI', 'Hosting'], cta: 'Init Core' },
    { name: 'Nexus', price: '490€', icon: Zap, description: 'Growth engine.', features: ['Multi-page', 'Sales AI Bot', 'Dynamic Gallery', 'SEO Booster'], cta: 'Init Nexus' },
    { name: 'Cyber', price: '990€', icon: Shield, description: 'Market dominance.', features: ['Unlimited', 'Custom Code', 'CRM AI Agent', 'Ad Campaigns'], cta: 'Init Cyber' },
];

const simpleAIResponse = (input: string, lang: string) => {
    const text = input.toLowerCase();
    if (text.includes('price') || text.includes('cena') || text.includes('preis')) return lang === 'pl' ? "System Core: 250€. Nexus: 490€. Inicjować zamówienie?" : "Core System: 250€. Nexus: 490€. Initialize order?";
    return lang === 'pl' ? "Przetwarzam zapytanie... Jestem gotów przejąć obsługę Twoich klientów." : "Processing query... I am ready to take over your customer service.";
};

export default function PortfolioPage() {
  const [lang, setLang] = useState<'en' | 'de' | 'pl'>('pl'); // Start with PL
  const t = translations[lang] || translations['en']; 
  const industryList = getIndustries(lang);
  const pricingList = getPricing(lang);

  const [activeTab, setActiveTab] = useState(industryList[0]);
  const [badgeIndex, setBadgeIndex] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<string>('Nexus');
  
  // States
  const [showIntro, setShowIntro] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  // Form & Modal States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  useEffect(() => { const timer = setTimeout(() => setShowIntro(false), 2200); return () => clearTimeout(timer); }, []);
  useEffect(() => { const interval = setInterval(() => { setBadgeIndex((prev) => (prev + 1) % t.hero.badges.length); }, 3000); return () => clearInterval(interval); }, [lang]);
  useEffect(() => { setActiveTab(industryList.find(i => i.id === activeTab.id) || industryList[0]); }, [lang]);

  // Chat
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([{ role: 'bot', text: 'System online. Ready.' }]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => { if (chatHistory.length > 1) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatHistory]);

  const handleChatSend = () => {
    if (!chatMessage.trim()) return;
    setChatHistory(prev => [...prev, { role: 'user', text: chatMessage }]);
    const reply = simpleAIResponse(chatMessage, lang);
    setTimeout(() => setChatHistory(prev => [...prev, { role: 'bot', text: reply }]), 800);
    setChatMessage('');
  };

  const handleFinalizePlan = (planName: string) => {
    setSelectedPlan(planName);
    document.getElementById('formularz-kontaktowy')?.scrollIntoView({ behavior: 'smooth' });
  };

  // --- PRAWDZIWA WYSYŁKA FORMULARZA (WERSJA JSON - BEZPIECZNA) ---
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitting(true);
      setFormError(false);

      const formData = new FormData(e.currentTarget);
      // Konwersja FormData na obiekt JSON
      const object = Object.fromEntries(formData);
      
      // Dodajemy klucz i inne pola ręcznie do JSON
      const json = JSON.stringify({
          ...object,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nowe Zlecenie (${lang}): ${selectedPlan}`
      });

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: json
        });

        const data = await response.json();

        if (data.success) {
            setIsSubmitted(true);
        } else {
            console.error("Web3Forms Error:", data);
            setFormError(true);
        }
      } catch (error) {
        console.error("Connection Error", error);
        setFormError(true);
      } finally {
        setIsSubmitting(false);
      }
  };

  return (
    <div className="min-h-screen bg-black text-neutral-300 font-sans selection:bg-amber-500/90 selection:text-black overflow-x-hidden !scroll-smooth relative">
      
      {/* SCROLL BAR */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-amber-500 origin-left z-[100]" style={{ scaleX }} />

      {/* INTRO */}
      <AnimatePresence>
        {showIntro && (
            <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black flex items-center justify-center">
                <div className="font-mono text-amber-500 text-xs md:text-sm text-center">
                    <p className="mb-2">{`> INITIALIZING CORE SYSTEMS...`}</p>
                    <div className="w-48 h-1 bg-neutral-900 mt-4 rounded-full overflow-hidden mx-auto"><motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} className="h-full bg-amber-500"/></div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL REGULAMINU */}
      <AnimatePresence>
        {showTerms && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setShowTerms(false)}>
                <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()} className="bg-neutral-900 border border-amber-500/30 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-[0_0_50px_rgba(245,158,11,0.1)]">
                    <div className="sticky top-0 bg-neutral-900 border-b border-neutral-800 p-4 flex justify-between items-center z-10"><h3 className="text-amber-500 font-mono font-bold flex items-center gap-2"><Lock size={16}/> {t.terms.title}</h3><button onClick={() => setShowTerms(false)} className="text-neutral-500 hover:text-white"><X size={20}/></button></div>
                    <div className="p-6 space-y-6 text-sm text-neutral-300 font-light leading-relaxed">{t.terms.content.map((item, idx) => (<div key={idx}><h4 className="text-white font-bold mb-2 font-mono uppercase">{item.t}</h4><p className="text-neutral-400">{item.d}</p></div>))}</div>
                    <div className="p-4 border-t border-neutral-800 bg-black/20 text-center"><button onClick={() => setShowTerms(false)} className="px-6 py-2 bg-amber-600 text-black font-bold uppercase text-xs rounded-sm hover:bg-amber-500 transition">{t.terms.close}</button></div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND */}
      <div className="fixed inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      {/* LANGUAGE SWITCHER */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-2">
         <div className="relative group">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded blur opacity-50 group-hover:opacity-100 transition duration-200"></div>
             <div className="relative bg-black border border-neutral-800 rounded p-1 flex items-center gap-1">
                {['en', 'de', 'pl'].map((l) => (
                    <button key={l} onClick={() => setLang(l as any)} className={`px-2 py-1 rounded text-xs font-bold uppercase transition-all ${lang === l ? 'bg-neutral-100 text-black' : 'text-neutral-500 hover:text-white'}`}>{l}</button>
                ))}
             </div>
         </div>
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden pt-10 z-10">
        <div className="h-8 mb-8 relative min-w-[200px] flex justify-center"><AnimatePresence mode='wait'><motion.div key={badgeIndex} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-amber-500/10 border border-amber-500/40 text-amber-400 text-xs font-mono tracking-wider uppercase"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>{t.hero.badges[badgeIndex]}</motion.div></AnimatePresence></div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-none text-white uppercase">{t.hero.titleStart} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 drop-shadow-[0_0_30px_rgba(245,158,11,0.3)]">{t.hero.titleEnd}</span></h1>
          <p className="text-xl md:text-2xl text-neutral-500 mb-12 max-w-3xl mx-auto font-light">{t.hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} className="px-10 py-4 bg-white text-black hover:bg-neutral-200 rounded-sm font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-3">{t.hero.ctaPortfolio} <Layout size={18} /></button>
            <button onClick={() => handleFinalizePlan('Consultation')} className="px-10 py-4 bg-transparent border border-neutral-700 hover:border-amber-500 hover:text-amber-500 text-white rounded-sm font-bold tracking-widest uppercase transition-all">{t.hero.ctaQuote}</button>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-32 px-4 border-y border-neutral-900 bg-black z-10 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            <div className="relative h-[400px] bg-neutral-900/50 rounded-lg overflow-hidden border border-neutral-800 flex items-center justify-center group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 to-transparent opacity-50"></div>
                <div className="text-amber-500/20 font-mono text-xs p-8 absolute inset-0 opacity-30 overflow-hidden whitespace-pre-wrap leading-tight select-none">{`import { Future } from '@webflow/core';\n\nclass DigitalEvolution extends AI {\n  constructor(business) {\n    super();\n    this.optimize(business);\n  }\n}\n// System Initialized...`}</div>
                <div className="relative z-10 w-32 h-32 border-2 border-amber-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.3)] animate-[spin_10s_linear_infinite]"><Cpu size={48} className="text-amber-500" /></div>
            </div>
            <div>
                <div className="text-amber-500 font-mono text-xs tracking-[0.2em] mb-4">{t.about.badge}</div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white uppercase">{t.about.title}</h2>
                <div className="space-y-6 text-neutral-400 text-lg leading-relaxed font-light">
                    <p>{t.about.p1}</p>
                    <p dangerouslySetInnerHTML={{__html: t.about.p2.replace('**', '<b class="text-white">').replace('**', '</b>')}}></p>
                    <p>{t.about.p3}</p>
                </div>
                <div className="mt-12 grid grid-cols-2 gap-8 border-t border-neutral-800 pt-8">
                    <div><div className="text-4xl font-black text-white">100%</div><div className="text-xs font-mono text-neutral-500 uppercase mt-1">{t.about.stat1}</div></div>
                    <div><div className="text-4xl font-black text-white">99.9%</div><div className="text-xs font-mono text-neutral-500 uppercase mt-1">{t.about.stat2}</div></div>
                </div>
            </div>
        </div>
      </section>

      {/* PORTFOLIO & CHAT */}
      <section id="portfolio" className="py-32 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
           <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
             <div><h2 className="text-4xl md:text-5xl font-bold mb-4 text-white uppercase">{t.portfolio.title}</h2><p className="text-neutral-500">{t.portfolio.subtitle}</p></div>
             <div className="flex gap-2 bg-neutral-900/50 p-1 rounded-sm border border-neutral-800">{industryList.map((item) => (<button key={item.id} onClick={() => setActiveTab(item)} className={`px-4 py-2 rounded-sm flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all ${activeTab.id === item.id ? 'bg-amber-600 text-black' : 'text-neutral-500 hover:text-white'}`}><item.icon size={14} /> {item.label}</button>))}</div>
           </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 flex flex-col justify-center order-2 lg:order-1">
              <div className="p-3 bg-amber-900/10 border border-amber-500/20 rounded mb-6 inline-block w-fit"><activeTab.icon size={32} className="text-amber-500" /></div>
              <h3 className="text-3xl font-bold mb-4 text-white uppercase">{activeTab.label}</h3>
              <button onClick={() => handleFinalizePlan('Custom System')} className="w-fit px-6 py-3 border border-neutral-700 hover:border-white hover:bg-white hover:text-black rounded-sm text-white transition-all flex items-center gap-3 uppercase text-sm font-bold tracking-wider">{t.portfolio.btnDetails} <ArrowRight size={16}/></button>
            </div>
            <div className="lg:col-span-2 h-[500px] bg-neutral-900 rounded-lg border border-neutral-800 relative overflow-hidden shadow-2xl order-1 lg:order-2 group ring-1 ring-neutral-800 hover:ring-amber-500/30 transition-all duration-500">
               <div className="h-10 bg-neutral-950 border-b border-neutral-800 flex items-center px-4 gap-2 z-20 relative">
                   <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div><div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div></div>
                   <div className="ml-4 flex-1 bg-neutral-900 h-6 rounded text-[10px] text-neutral-600 flex items-center px-3 font-mono truncate border border-neutral-800">https://webflow-future.com/preview/{activeTab.id}</div>
               </div>
               <div className="h-[calc(100%-40px)] w-full bg-white overflow-hidden relative"><PreviewComponent type={activeTab.id} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-neutral-900/20 border-y border-neutral-900 z-10 relative">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
             <div><h2 className="text-4xl font-bold mb-6 text-white uppercase">{t.chat.title} <span className="text-amber-500">{t.chat.titleHighlight}</span></h2><p className="text-neutral-400 text-lg mb-8">{t.chat.desc}</p></div>
             <div className="w-full bg-black rounded-sm border border-neutral-800 shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col h-[400px]">
                <div className="bg-neutral-900 p-3 flex items-center justify-between border-b border-neutral-800"><div className="flex items-center gap-2"><Terminal size={14} className="text-amber-500"/><span className="font-mono text-xs text-white uppercase">{t.chat.botName}</span></div><div className="text-[10px] text-green-500 font-mono flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> {t.chat.status}</div></div>
                <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-sm">{chatHistory.map((msg, idx) => (<div key={idx} className={`flex ${msg.role === 'bot' ? 'justify-start' : 'justify-end'}`}><div className={`max-w-[85%] p-3 rounded-sm ${msg.role === 'bot' ? 'bg-neutral-900 text-amber-500 border border-neutral-800' : 'bg-neutral-800 text-white'}`}>{msg.text}</div></div>))}<div ref={chatEndRef} /></div>
                <div className="p-2 bg-black border-t border-neutral-800 flex gap-2"><input className="flex-1 bg-neutral-900 text-white font-mono text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-amber-500 border border-transparent" placeholder={t.chat.placeholder} value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleChatSend()}/><button onClick={handleChatSend} className="px-3 bg-amber-600 text-black hover:bg-amber-500 transition rounded-sm"><ArrowRight size={16}/></button></div>
             </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="cennik" className="py-32 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16"><h2 className="text-4xl font-bold mb-4 text-white uppercase">{t.pricing.title}</h2><p className="text-neutral-500">{t.pricing.subtitle}</p></div>
            <div className="grid md:grid-cols-3 gap-6">
                {pricingList.map((plan, i) => {
                    const isSelected = selectedPlan === plan.name;
                    return (
                        <motion.div key={i} onClick={() => setSelectedPlan(plan.name)} whileHover={{ y: -5 }} className={`relative p-8 rounded-sm border cursor-pointer transition-all duration-300 group ${isSelected ? 'bg-neutral-900/80 border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.15)] z-10 scale-105' : 'bg-black border-neutral-800 hover:border-neutral-600 opacity-60 hover:opacity-100'}`}>
                            {isSelected && <div className="absolute top-0 right-0 bg-amber-500 text-black text-[10px] font-bold px-3 py-1 uppercase">SELECTED</div>}
                            <div className="mb-8"><plan.icon size={24} className={isSelected ? "text-amber-500" : "text-neutral-500"} /><h3 className={`text-xl font-bold mt-4 uppercase tracking-wide transition-colors ${isSelected ? 'text-white' : 'text-neutral-400'}`}>{plan.name}</h3><div className={`text-4xl font-black mt-2 font-mono transition-colors ${isSelected ? 'text-white' : 'text-neutral-500'}`}>{plan.price}</div></div>
                            <ul className="space-y-4 mb-10 text-left">{plan.features.map((ft, idx) => (<li key={idx} className="flex items-center gap-3 text-sm text-neutral-300 font-mono"><div className={`w-1 h-1 rounded-full ${isSelected ? 'bg-amber-500' : 'bg-neutral-600'}`}></div> {ft}</li>))}</ul>
                            <button onClick={(e) => { e.stopPropagation(); handleFinalizePlan(plan.name); }} className={`w-full py-3 rounded-sm font-bold uppercase tracking-widest text-xs transition-all ${isSelected ? 'bg-amber-600 text-black hover:bg-amber-500 shadow-lg shadow-amber-500/20' : 'bg-neutral-800 text-white hover:bg-neutral-700'}`}>[{plan.cta}]</button>
                        </motion.div>
                    );
                })}
            </div>
        </div>
      </section>

      {/* FOOTER & FORMULARZ */}
      <footer id="formularz-kontaktowy" className="py-24 bg-black border-t border-neutral-900 relative z-10">
        <div className="max-w-3xl mx-auto px-4">
            <div className="border border-neutral-800 bg-neutral-900/30 p-8 md:p-12 relative overflow-hidden backdrop-blur-sm">
                
                {/* SUCCESS / ERROR OVERLAY */}
                <AnimatePresence>
                    {(isSubmitted || formError) && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-neutral-900 z-50 flex flex-col items-center justify-center text-center p-8">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${formError ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                                {formError ? <X size={40}/> : <Check size={40} />}
                            </motion.div>
                            <h3 className="text-2xl font-bold text-white uppercase mb-2">{formError ? "SYSTEM_ERROR" : "SYSTEM_OK"}</h3>
                            <p className={`${formError ? 'text-red-500' : 'text-green-500'} font-mono`}>{formError ? t.form.error : t.form.success}</p>
                            <button onClick={() => { setIsSubmitted(false); setFormError(false); }} className="mt-8 text-neutral-500 text-xs hover:text-white underline">RESET FORM</button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="text-center mb-10">
                    <div className="inline-block px-2 py-1 border border-amber-500/30 text-amber-500 text-[10px] font-mono mb-4">SYSTEM_READY</div>
                    <h2 className="text-3xl font-bold mb-4 text-white uppercase">{t.form.title}</h2>
                    <p className="text-neutral-500">{t.form.subtitle}</p>
                </div>

                {/* FORMULARZ (JSON VERSION) */}
                <form className="space-y-6" onSubmit={handleFormSubmit}>
                    {/* USUNELIŚMY INPUT HIDDEN, ŻEBY SIĘ NIE GRYZŁO Z JSONEM */}

                    <div className="border border-amber-500/30 bg-amber-900/10 p-4 flex items-center gap-3 text-amber-500 font-mono text-sm">
                        <span className="animate-pulse">●</span>
                        <div><span className="text-[10px] text-amber-500/50 uppercase block">{t.form.selected}</span><div className="font-bold">{selectedPlan}</div></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-1"><label className="text-[10px] uppercase text-neutral-500 font-bold tracking-wider">{t.form.name}</label><input required name="name" type="text" className="w-full bg-black border border-neutral-800 p-3 text-white focus:border-amber-500 outline-none transition-colors font-mono text-sm" /></div>
                        <div className="space-y-1"><label className="text-[10px] uppercase text-neutral-500 font-bold tracking-wider">{t.form.email}</label><input required name="email" type="email" className="w-full bg-black border border-neutral-800 p-3 text-white focus:border-amber-500 outline-none transition-colors font-mono text-sm" /></div>
                    </div>
                    <div className="space-y-1"><label className="text-[10px] uppercase text-neutral-500 font-bold tracking-wider">{t.form.phone}</label><input name="phone" type="tel" className="w-full bg-black border border-neutral-800 p-3 text-white focus:border-amber-500 outline-none transition-colors font-mono text-sm" /></div>
                    <div className="space-y-1"><label className="text-[10px] uppercase text-neutral-500 font-bold tracking-wider">{t.form.msg}</label><textarea name="message" rows={3} className="w-full bg-black border border-neutral-800 p-3 text-white focus:border-amber-500 outline-none transition-colors font-mono text-sm"></textarea></div>
                    
                    {/* CHECKBOX REGULAMINU */}
                    <div className="flex items-start gap-3">
                        <input required type="checkbox" className="mt-1 w-4 h-4 bg-black border-neutral-800 rounded accent-amber-500 focus:ring-amber-500" />
                        <span className="text-xs text-neutral-500">
                            {t.form.terms} <br/>
                            <button type="button" onClick={() => setShowTerms(true)} className="text-amber-500 hover:underline">{t.terms.link}</button>
                        </span>
                    </div>

                    <button disabled={isSubmitting} className="w-full bg-white text-black font-bold py-4 uppercase tracking-widest hover:bg-neutral-200 transition flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed">
                        {isSubmitting ? <><Loader2 className="animate-spin" size={18} /> PROCESSING...</> : <>{t.form.btn} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/></>}
                    </button>
                    <p className="text-center text-[10px] text-neutral-600 font-mono uppercase">{t.form.footer}</p>
                </form>
            </div>
            <div className="mt-16 text-center text-neutral-600 text-xs font-mono uppercase">
                <p>&copy; 2025 WebFlow Future. {t.footer.rights}</p>
                <button onClick={() => setShowTerms(true)} className="mt-2 hover:text-white transition">{t.terms.link}</button>
            </div>
        </div>
      </footer>
    </div>
  );
}
