/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldAlert, Mail, Search, ChevronRight, Users, Scale } from 'lucide-react';
import { membersData } from '../data';
import { Member } from '../types';

export default function Members() {
  const [filter, setFilter] = useState<'ALL' | 'GOUVERNEMENT' | 'FAO' | 'PAM'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = membersData.filter((member) => {
    const matchesInst = filter === 'ALL' || member.institution === filter;
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.bio.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesInst && matchesSearch;
  });

  const getInstitutionBadge = (institution: 'FAO' | 'PAM' | 'GOUVERNEMENT' | 'TECHNIQUE') => {
    switch (institution) {
      case 'FAO':
        return {
          text: 'FAO (Onu)',
          style: 'bg-emerald-55 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800'
        };
      case 'PAM':
        return {
          text: 'PAM (Onu)',
          style: 'bg-blue-55 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800'
        };
      case 'GOUVERNEMENT':
        return {
          text: 'État Souverain',
          style: 'bg-amber-55 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800'
        };
      default:
        return {
          text: 'Comité Technique',
          style: 'bg-slate-55 text-slate-800 border-slate-200 dark:bg-slate-950/40 dark:text-slate-400 dark:border-slate-800'
        };
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500" id="screen-members">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-md border border-blue-900/40">
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-400/5 blur-3xl rounded-full" />
        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight font-sans">
            Membres et Gouvernance
          </h1>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed">
            Découvrez l'organe décisionnel inter-institutionnel du CGFAOPAM. Nos membres coordonnent quotidiennement les politiques d'aide nutritionnelle, d'intervention logistique et de productivité agricole nationale.
          </p>
        </div>
      </div>

      {/* Governance Framework Overview */}
      <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <div className="p-2.5 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 rounded-lg w-fit">
            <Users size="20" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Comité Paritaire</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Une structure décisionnelle équilibrée où l'État et les agences des Nations Unies (FAO, PAM) disposent d'un pouvoir de codécision égalitaire pour l'allocation budgétaire.
          </p>
        </div>
        <div className="space-y-2">
          <div className="p-2.5 bg-blue-55 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 rounded-lg w-fit">
            <Scale size="20" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Transparence de Gestion</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Un processus d'audit permanent et de reporting direct auprès des bailleurs onusiens pour assurer l'efficacité de chaque franc dépensé sur le terrain.
          </p>
        </div>
        <div className="space-y-2">
          <div className="p-2.5 bg-amber-55 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400 rounded-lg w-fit">
            <ShieldAlert size="20" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Validation Technique</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Chaque projet est certifié par des ingénieurs agronomes (FAO) et des nutritionnistes (PAM) avant son déploiement communautaire.
          </p>
        </div>
      </div>

      {/* Interactive Controls Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
        {/* Filters */}
        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'GOUVERNEMENT', 'FAO', 'PAM'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === type
                  ? 'bg-blue-800 text-white shadow'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {type === 'ALL' ? 'Tous les Membres' : type === 'GOUVERNEMENT' ? 'Gouvernement d\'État' : type}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Rechercher un membre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl pl-9 pr-4 py-2 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
          <Search size="14" className="absolute left-3 top-3 text-slate-400" />
        </div>
      </div>

      {/* Members Grid */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="members-cards-grid">
          {filteredMembers.map((member) => {
            const badge = getInstitutionBadge(member.institution);
            return (
              <div 
                key={member.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800/80 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                {/* Visual Top Bar */}
                <div className="h-2 bg-blue-850 dark:bg-blue-700 bg-blue-800" />
                
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    {/* Member Image with referrerPolicy="no-referrer" for privacy and security */}
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover border-2 border-slate-100 dark:border-slate-700 flex-shrink-0 bg-slate-100"
                    />
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${badge.style}`}>
                        {badge.text}
                      </span>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mt-1.5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                        {member.name}
                      </h4>
                    </div>
                  </div>
                  
                  <p className="text-[11.5px] font-bold text-slate-500 font-mono">
                    {member.role}
                  </p>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-4">
                    {member.bio}
                  </p>
                </div>

                {/* Footer action */}
                {member.email && (
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <a 
                      href={`mailto:${member.email}`}
                      className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 flex items-center gap-1.5 transition-colors"
                    >
                      <Mail size="12" /> {member.email}
                    </a>
                    <ChevronRight size="12" className="text-slate-400" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-slate-400 text-sm">Aucun membre ne correspond à votre recherche.</p>
        </div>
      )}
    </div>
  );
}
