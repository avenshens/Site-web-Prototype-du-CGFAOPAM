/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sprout, Apple, ArrowRight, ShieldCheck, HeartHandshake, Milestone } from 'lucide-react';
import { ScreenType } from '../types';
import Logo from './Logo';

interface HomeProps {
  onNavigate: (screen: ScreenType) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500" id="screen-home">
      
      {/* 1. Bento Grid Core */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-300" id="bento-grid-dashboard">
        
        {/* Card 1: Hero Section (col-span-8) */}
        <div className="md:col-span-8 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-6 md:p-10 shadow-sm flex flex-col justify-between relative overflow-hidden min-h-[420px] border border-blue-900/40">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <svg className="w-96 h-96 -mr-12 -mb-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
            </svg>
          </div>
          <div className="absolute -right-10 -bottom-10 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          
          <div className="space-y-4 max-w-xl">
            <span className="bg-blue-500/20 text-blue-200 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest font-mono">
              Portail Officiel du Comité de Gestion
            </span>
            <h1 className="text-3xl md:text-4xl font-black mt-2 leading-tight tracking-tight">
              Réponse stratégique face aux défis de l'alimentation
            </h1>
            <p className="text-blue-100/80 text-sm leading-relaxed">
              Gérer l'impact global à travers une coopération coordonnée entre l'État ivoirien, la FAO et le PAM pour éradiquer la faim et assurer la sécurité alimentaire durable.
            </p>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('programs')}
              className="bg-amber-400 hover:bg-amber-300 text-slate-900 px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all transform hover:-translate-y-0.5 shadow-md shadow-amber-400/20 cursor-pointer"
            >
              Découvrir les Programmes
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button
              onClick={() => onNavigate('portal')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer"
            >
              Portail de Services
            </button>
          </div>
        </div>

        {/* Card 2: Impact Stats (col-span-4) */}
        <div className="md:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between border-l-4 border-l-amber-400 relative overflow-hidden">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold font-mono">Statistiques & Impact</span>
            
            <div className="space-y-5">
              <div>
                <p className="text-3xl font-black text-blue-900 dark:text-blue-400">235 000</p>
                <p className="text-xs text-slate-500 mt-1">Personnes assistées annuellement</p>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2">
                  <div className="bg-blue-600 h-1.5 rounded-full w-[75%]" />
                </div>
              </div>
              
              <div>
                <p className="text-3xl font-black text-blue-900 dark:text-blue-400">420 Écoles</p>
                <p className="text-xs text-slate-500 mt-1">Équipées en cantines scolaires</p>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2">
                  <div className="bg-amber-50 h-1.5 rounded-full w-[90%]" />
                </div>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => onNavigate('stats')}
            className="text-blue-700 dark:text-blue-400 hover:text-blue-800 text-xs font-bold flex items-center gap-1.5 mt-6 uppercase tracking-wider font-mono cursor-pointer"
          >
            Voir le rapport complet
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Card 3: Welcome & About (col-span-4) */}
        <div className="md:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Logo size="sm" showText={false} />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Le Comité National</h3>
                <p className="text-[10px] text-amber-500 font-mono uppercase font-bold">Gouvernance</p>
              </div>
            </div>
            
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
              Le <strong>CGFAOPAM</strong> est le maillon institutionnel unissant l'État aux géants de l'alimentation de l'ONU : la <strong>FAO</strong> et le <strong>PAM</strong>. Nous veillons à ce que l'aide humanitaire s'articule avec des investissements agricoles résilients à long terme.
            </p>
          </div>
          
          <button
            onClick={() => onNavigate('members')}
            className="w-full mt-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-[10px] font-bold text-slate-600 dark:text-slate-355 uppercase tracking-widest transition-colors cursor-pointer"
          >
            Liste Complète & Organes
          </button>
        </div>

        {/* Card 4: Programs & Dual Pillars Highlights (col-span-5) */}
        <div className="md:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold font-mono">Priorités d'Actions</span>
            
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/50 dark:border-blue-900/40">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white mb-2.5 shadow-sm">
                  <Sprout size="16" />
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Sécurité Durable</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Fourniture d'intrants et semences par la FAO.</p>
              </div>
              
              <div className="p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100/50 dark:border-amber-900/40">
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-slate-900 mb-2.5 shadow-sm">
                  <Apple size="16" />
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Cantines du PAM</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Repas chauds scolaires communautaires.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-blue-700 dark:text-blue-400">
            <span className="uppercase tracking-wider">PROGRAMMES DIRECTS</span>
            <button onClick={() => onNavigate('programs')} className="underline cursor-pointer uppercase font-mono tracking-wider">Détails</button>
          </div>
        </div>

        {/* Card 5: Contact / Hotline (col-span-3) */}
        <div className="md:col-span-3 bg-slate-900 dark:bg-slate-950 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between border border-slate-800">
          <div className="space-y-4">
            <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase font-mono">Ligne Directe</span>
            <h3 className="text-xl font-bold mt-2 font-sans tracking-tight">Contact & Assistance</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Besoin d'aide technique pour votre coopérative rurale ou d'intégrer le réseau d'alimentation scolaire ?
            </p>
          </div>
          
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2.5 text-xs text-slate-300 font-mono">
              <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span>+237 656 543 174</span>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full py-2.5 bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold rounded-2xl transition-all cursor-pointer shadow-lg shadow-blue-900/35 uppercase tracking-wider"
            >
              Écrire au secrétariat
            </button>
          </div>
        </div>

      </div>

      {/* 2. Recent Activity / News Section */}
      <section className="space-y-6 pt-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Dernières Actualités</h3>
            <p className="text-xs text-slate-500 mt-1 font-mono">Suivez nos actions humanitaires et agricoles sur le terrain</p>
          </div>
          <button 
            onClick={() => onNavigate('portal')}
            className="text-xs uppercase tracking-wider font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer font-mono"
          >
            Tout voir
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card A */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="p-6 space-y-4">
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 px-2.5 py-1 rounded-full font-mono">CANTINES</span>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm line-clamp-2">Inauguration de 15 nouvelles cantines dans la région de l'Ouest</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                Le secrétaire exécutif de CGFAOPAM a inauguré les nouvelles infrastructures de préparation et de stockage de vivres scolaires, financées par le PAM.
              </p>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-mono flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/20">
              <span>Publié le 24 Juin 2026</span>
              <span onClick={() => onNavigate('programs')} className="text-blue-700 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5">Détails <ArrowRight size="10" /></span>
            </div>
          </div>

          {/* Card B */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="p-6 space-y-4">
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 px-2.5 py-1 rounded-full font-mono">SEMENCES</span>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm line-clamp-2">Lancement officiel de la campagne de distribution de semences de riz</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                La FAO a fourni un stock de 45 tonnes de semences de riz de haute qualité au Comité, prêtes à être déployées auprès de 2 500 exploitants de l'Est.
              </p>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-mono flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/20">
              <span>Publié le 19 Juin 2026</span>
              <span onClick={() => onNavigate('programs')} className="text-blue-700 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5">Détails <ArrowRight size="10" /></span>
            </div>
          </div>

          {/* Card C */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="p-6 space-y-4">
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 px-2.5 py-1 rounded-full font-mono">CLIMAT</span>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm line-clamp-2">Atelier de formation sur la résilience climatique rurale</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                Des experts en agroécologie ont formé 120 leaders de coopératives agricoles aux méthodes de conservation de l'eau en période de sécheresse.
              </p>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-mono flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/20">
              <span>Publié le 15 Juin 2026</span>
              <span onClick={() => onNavigate('programs')} className="text-blue-700 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5">Détails <ArrowRight size="10" /></span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Joint CTA Section */}
      <section className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-md border border-blue-950 relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-amber-400/5 blur-3xl pointer-events-none" />
        <h3 className="text-2xl md:text-3xl font-bold font-sans tracking-tight">Besoin d'un accompagnement en semences ou d'une cantine scolaire ?</h3>
        <p className="text-xs md:text-sm text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Que vous soyez président de coopérative agricole, directeur d'école primaire ou représentant communautaire, soumettez votre demande sur notre Portail Officiel pour étude par nos comités techniques.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onNavigate('portal')}
            className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-2xl shadow-lg shadow-amber-400/10 cursor-pointer text-xs uppercase tracking-wider"
          >
            Accéder aux Démarches en Ligne
          </button>
        </div>
      </section>
    </div>
  );
}
