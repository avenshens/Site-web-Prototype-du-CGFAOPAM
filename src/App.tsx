/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Globe, HelpCircle, PhoneCall, Copyright } from 'lucide-react';
import { ScreenType } from './types';

// Import our modular sub-screens & widgets
import Logo from './components/Logo';
import AIChatbot from './components/AIChatbot';
import Home from './components/Home';
import Members from './components/Members';
import Programs from './components/Programs';
import Stats from './components/Stats';
import Portal from './components/Portal';
import Contact from './components/Contact';

export default function App() {
  const [screen, setScreen] = useState<ScreenType>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-scroll to top when screen changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  // Sync document title with current screen
  useEffect(() => {
    const titles: Record<ScreenType, string> = {
      home: "Comité de gestion du FAO et du PAM",
      members: "Membres et Gouvernance | CGFAOPAM",
      programs: "Programmes | CGFAOPAM",
      stats: "Statistiques et Impact | CGFAOPAM",
      portal: "Portail Officiel | Comité de gestion du FAO et du PAM",
      contact: "Contact | CGFAOPAM"
    };
    document.title = titles[screen] || "CGFAOPAM - Comité de gestion du FAO et du PAM";
  }, [screen]);

  const handleNavigate = (target: ScreenType) => {
    setScreen(target);
    setMobileMenuOpen(false);
  };

  // Render sub-screens based on state
  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'members':
        return <Members />;
      case 'programs':
        return <Programs />;
      case 'stats':
        return <Stats />;
      case 'portal':
        return <Portal />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      
      {/* 1. Header / Navbar Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo with link to Home */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavigate('home'); }} 
            className="flex items-center"
            id="header-logo-link"
          >
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links (Visible only on desktop md+) */}
          <nav className="hidden md:flex items-center gap-6" id="desktop-nav">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleNavigate('home'); }}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                screen === 'home' 
                  ? 'text-blue-700 dark:text-blue-400' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              Accueil
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleNavigate('members'); }}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                screen === 'members' 
                  ? 'text-blue-700 dark:text-blue-400' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              Membres
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleNavigate('programs'); }}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                screen === 'programs' 
                  ? 'text-blue-700 dark:text-blue-400' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              Programmes
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleNavigate('stats'); }}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                screen === 'stats' 
                  ? 'text-blue-700 dark:text-blue-400' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              Statistiques
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleNavigate('portal'); }}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                screen === 'portal' 
                  ? 'text-blue-700 dark:text-blue-400' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              Portail Officiel
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleNavigate('contact'); }}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                screen === 'contact' 
                  ? 'text-blue-700 dark:text-blue-400' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Quick Info / Language Selector (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <span className="text-[10px] font-bold font-mono px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/55 uppercase flex items-center gap-1">
              <Globe size="10" /> FR-CI (FRANÇAIS)
            </span>
          </div>

          {/* Mobile Hamburger Button (Visible only on mobile) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            aria-label="Toggle menu"
            id="mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X size="22" /> : <Menu size="22" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-6 space-y-4 animate-in slide-in-from-top-4 duration-300"
            id="mobile-drawer"
          >
            <nav className="flex flex-col gap-3" id="mobile-nav">
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); handleNavigate('home'); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  screen === 'home' 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Accueil
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); handleNavigate('members'); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  screen === 'members' 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Membres
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); handleNavigate('programs'); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  screen === 'programs' 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Programmes
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); handleNavigate('stats'); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  screen === 'stats' 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Statistiques
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); handleNavigate('portal'); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  screen === 'portal' 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Portail Officiel
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); handleNavigate('contact'); }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  screen === 'contact' 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Contact
              </a>
            </nav>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <span className="text-[10px] font-bold font-mono px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/55 uppercase flex items-center gap-1 w-fit">
                <Globe size="10" /> FR-CI (FRANÇAIS)
              </span>
            </div>
          </div>
        )}
      </header>

      {/* 2. Main Page Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {renderScreen()}
      </main>

      {/* 3. Embedded Floating AI Chatbot (Available on each page) */}
      <AIChatbot />

      {/* 4. Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-auto" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand/Logo Info */}
          <div className="md:col-span-4 space-y-4">
            <Logo size="md" className="filter brightness-125" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Le Comité de Gestion du FAO et du PAM (CGFAOPAM) est une entité conjointe d'État coordonnant l'aide humanitaire alimentaire et les politiques de résilience agricole durable.
            </p>
          </div>

          {/* Quick Navigation links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-1.5">
              <Landmark size="14" className="text-amber-400" /> Plan du Portail
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('home'); }} className="hover:text-white transition-colors">Accueil / Présentation</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('members'); }} className="hover:text-white transition-colors">Gouvernance & Membres</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('programs'); }} className="hover:text-white transition-colors">Actions & Programmes</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('stats'); }} className="hover:text-white transition-colors">Indicateurs d'Impact</a>
            </div>
          </div>

          {/* Online Services */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-1.5">
              <HelpCircle size="14" className="text-amber-400" /> Services en Ligne
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('portal'); }} className="hover:text-white transition-colors">Demandes de Semences (FAO)</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('portal'); }} className="hover:text-white transition-colors">Cantines Scolaires (PAM)</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('portal'); }} className="hover:text-white transition-colors">Bibliothèque Documentaire</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('contact'); }} className="hover:text-white transition-colors">Assistance & Bureaux</a>
            </div>
          </div>

          {/* Emergency contacts */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-1.5">
              <PhoneCall size="14" className="text-amber-400" /> Urgences
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pour signaler un cas de crise ou d'insécurité alimentaire majeure :
            </p>
            <span className="font-mono text-xs text-amber-400 font-bold block pt-1">Standard : +237 672 430 660</span>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] text-slate-500 font-mono">
          <span className="flex items-center gap-1">
            <Copyright size="12" /> {new Date().getFullYear()} CGFAOPAM. Tous droits réservés. République du Cameroun.
          </span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">ONU MINADER / CI</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
