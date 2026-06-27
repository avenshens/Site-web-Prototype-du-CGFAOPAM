/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sprout, Apple, Truck, Trees, Warehouse, ChevronDown, ChevronUp, DollarSign, Users, MapPin, Award } from 'lucide-react';
import { programsData } from '../data';
import { Program } from '../types';

export default function Programs() {
  const [activeTab, setActiveTab] = useState<'ALL' | 'FAO' | 'PAM'>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>('p1'); // Default open first

  const filteredPrograms = programsData.filter((prog) => {
    if (activeTab === 'ALL') return true;
    return prog.partner === activeTab || (prog.partner === 'CONJOINT' && (activeTab === 'FAO' || activeTab === 'PAM'));
  });

  const getIcon = (name: string) => {
    switch (name) {
      case 'Sprout':
        return <Sprout size="24" />;
      case 'Apple':
        return <Apple size="24" />;
      case 'Truck':
        return <Truck size="24" />;
      case 'Trees':
        return <Trees size="24" />;
      case 'Warehouse':
        return <Warehouse size="24" />;
      default:
        return <Sprout size="24" />;
    }
  };

  const getPartnerBadge = (partner: 'FAO' | 'PAM' | 'CONJOINT') => {
    switch (partner) {
      case 'FAO':
        return {
          text: 'Projet FAO',
          style: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900'
        };
      case 'PAM':
        return {
          text: 'Projet PAM / WFP',
          style: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900'
        };
      default:
        return {
          text: 'Projet Conjoint FAO & PAM',
          style: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900'
        };
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500" id="screen-programs">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-md border border-blue-900/40">
        <div className="absolute left-0 bottom-0 w-full h-1 bg-gradient-to-r from-blue-500 via-amber-400 to-blue-800" />
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-800/40 blur-3xl rounded-full" />
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider">
            Actions sur le Terrain
          </span>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight font-sans">
            Nos Programmes Stratégiques
          </h1>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed">
            Le CGFAOPAM supervise et audite un portefeuille de projets structurants. Nous associons le transfert immédiat d'aide nutritionnelle à la mise en place de cultures durables résilientes.
          </p>
        </div>
      </div>

      {/* Navigation Filter Tabs */}
      <div className="flex justify-center border-b border-slate-200 dark:border-slate-800 pb-px">
        <div className="flex gap-2 bg-slate-50 dark:bg-slate-950 p-1 rounded-2xl border border-slate-100 dark:border-slate-850">
          {(['ALL', 'FAO', 'PAM'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {tab === 'ALL' ? 'Tous les Programmes' : tab === 'FAO' ? 'Développement Agricole (FAO)' : 'Aide & Nutrition (PAM)'}
            </button>
          ))}
        </div>
      </div>

      {/* Programs List */}
      <div className="space-y-6" id="programs-accordion-container">
        {filteredPrograms.map((program) => {
          const isExpanded = expandedId === program.id;
          const partner = getPartnerBadge(program.partner);
          return (
            <div
              key={program.id}
              className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 shadow-sm ${
                isExpanded 
                  ? 'border-blue-600/40 ring-1 ring-blue-600/10' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Header block (Clickable to toggle expand) */}
              <div
                onClick={() => toggleExpand(program.id)}
                className="p-6 flex items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-center gap-4">
                  {/* Icon Container */}
                  <div className={`p-3 rounded-xl flex-shrink-0 ${
                    program.partner === 'FAO' 
                      ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300' 
                      : program.partner === 'PAM'
                      ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300'
                      : 'bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                  }`}>
                    {getIcon(program.iconName)}
                  </div>
                  
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${partner.style}`}>
                        {partner.text}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        program.status === 'Actif' 
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-400' 
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-400'
                      }`}>
                        {program.status}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base md:text-lg mt-2 font-sans tracking-tight">
                      {program.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {program.description}
                    </p>
                  </div>
                </div>

                <div className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
                  {isExpanded ? <ChevronUp size="20" /> : <ChevronDown size="20" />}
                </div>
              </div>

              {/* Expanded details block */}
              {isExpanded && (
                <div className="border-t border-slate-100 dark:border-slate-800 p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20 rounded-b-2xl animate-in slide-in-from-top-2 duration-300">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono">
                      Objectif et Description Globale
                    </h4>
                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {program.longDescription}
                    </p>
                  </div>

                  {/* Core Metrics grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="programs-metrics-grid">
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-150 dark:border-slate-800/80 flex gap-3 items-center">
                      <div className="p-2.5 bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-300 rounded-lg">
                        <DollarSign size="18" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono block uppercase">Budget Engagé</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">{program.budget}</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-150 dark:border-slate-800/80 flex gap-3 items-center">
                      <div className="p-2.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 rounded-lg">
                        <Users size="18" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono block uppercase">Cible Estimée</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">{program.beneficiaries}</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-150 dark:border-slate-800/80 flex gap-3 items-center">
                      <div className="p-2.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 rounded-lg">
                        <MapPin size="18" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono block uppercase">Déploiement</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">{program.region}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements and progress */}
                  <div className="space-y-3 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-150 dark:border-slate-800/80">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
                      <Award size="14" className="text-amber-500" /> Réalisations Clés Récentes (2025/2026)
                    </h4>
                    <ul className="space-y-2.5 pt-1.5">
                      {program.keyAchievements.map((achievement, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          <span className="inline-flex h-5 w-5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 items-center justify-center font-bold font-mono text-[9px] flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
