/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, PlusCircle, CheckCircle, Clock, AlertTriangle, FileText, Download, Upload, HelpCircle, FileCheck, Send } from 'lucide-react';
import { defaultRequests } from '../data';
import { PortalRequest } from '../types';
import Logo from './Logo';

export default function Portal() {
  const [requests, setRequests] = useState<PortalRequest[]>(defaultRequests);
  const [activeTab, setActiveTab] = useState<'LIST' | 'FORM' | 'LIBRARY'>('LIST');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [applicantName, setApplicantName] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PortalRequest['category']>('Semences');
  const [details, setDetails] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [newRequestID, setNewRequestID] = useState('');

  // Search filter
  const filteredRequests = requests.filter((req) => 
    req.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: PortalRequest['status']) => {
    switch (status) {
      case 'Approuvé':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 text-emerald-800 dark:text-emerald-400',
          icon: <CheckCircle size="14" className="text-emerald-600" />
        };
      case 'En cours de traitement':
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 text-blue-800 dark:text-blue-400',
          icon: <Clock size="14" className="text-blue-600" />
        };
      case 'Besoin d\'informations':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 text-amber-800 dark:text-amber-400',
          icon: <AlertTriangle size="14" className="text-amber-600" />
        };
      default:
        return {
          bg: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 text-rose-800 dark:text-rose-400',
          icon: <AlertTriangle size="14" className="text-rose-600" />
        };
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !title || !details) return;

    const requestID = `req-0${requests.length + 1}-${Math.floor(Math.random() * 90 + 10)}`;
    const newRequest: PortalRequest = {
      id: requestID,
      title,
      category,
      status: 'En cours de traitement',
      submittedAt: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      applicantName,
      details
    };

    setRequests(prev => [newRequest, ...prev]);
    setNewRequestID(requestID);
    setSubmitSuccess(true);
    
    // Reset Form
    setApplicantName('');
    setTitle('');
    setDetails('');
  };

  const officialDocs = [
    { title: "Cadre National Stratégique d'Aide Alimentaire 2026", type: "PDF", size: "2.4 Mo" },
    { title: "Manuel de gestion des stocks de cantine (PAM)", type: "PDF", size: "1.8 Mo" },
    { title: "Guide de production agroécologique des semences d'Est", type: "PDF", size: "4.1 Mo" },
    { title: "Formulaire d'enregistrement des coopératives agricoles", type: "DOCX", size: "320 Ko" }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500" id="screen-portal">
      {/* Portal Top Bar Banner */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-md border border-blue-900/40">
        <div className="absolute right-0 top-0 w-72 h-72 bg-blue-800/10 blur-3xl rounded-full" />
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2">
            <Logo size="sm" showText={false} />
            <span className="text-xs font-mono text-amber-400 font-bold tracking-wider uppercase">PORTAIL DE SERVICES CONJOINTS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight font-sans">
            Guichet Unique Numérique
          </h1>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed">
            Soumettez et suivez en temps réel vos demandes d'intrants (FAO), d'inscription aux cantines scolaires (PAM) ou de formation. Un espace sécurisé dédié aux coopératives et directions d'écoles.
          </p>
        </div>
      </div>

      {/* Internal Portal Tabs Navigation */}
      <div className="border-b border-slate-200 dark:border-slate-800 flex gap-4 overflow-x-auto pb-px" id="portal-tabs-nav">
        <button
          onClick={() => { setActiveTab('LIST'); setSubmitSuccess(false); }}
          className={`pb-4 text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap px-1 ${
            activeTab === 'LIST'
              ? 'border-blue-700 text-blue-800 dark:text-blue-400 dark:border-blue-400'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Suivre les Demandes d'Aide ({requests.length})
        </button>
        <button
          onClick={() => { setActiveTab('FORM'); setSubmitSuccess(false); }}
          className={`pb-4 text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap px-1 flex items-center gap-1.5 ${
            activeTab === 'FORM'
              ? 'border-blue-700 text-blue-800 dark:text-blue-400 dark:border-blue-400'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <PlusCircle size="14" /> Nouvelle Démarche en Ligne
        </button>
        <button
          onClick={() => { setActiveTab('LIBRARY'); setSubmitSuccess(false); }}
          className={`pb-4 text-xs font-bold transition-all border-b-2 cursor-pointer whitespace-nowrap px-1 ${
            activeTab === 'LIBRARY'
              ? 'border-blue-700 text-blue-800 dark:text-blue-400 dark:border-blue-400'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Bibliothèque de Documents Officiels
        </button>
      </div>

      {/* CONTENT SWITCHER */}
      
      {/* 1. LIST VIEW */}
      {activeTab === 'LIST' && (
        <div className="space-y-6 animate-in fade-in duration-350">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-800">
            <span className="text-[11px] text-slate-500 font-mono">Dossiers déposés par les coopératives et directeurs d'écoles</span>
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Rechercher par coopérative ou titre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl pl-9 pr-4 py-2 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              <Search size="14" className="absolute left-3 top-2.5 text-slate-400" />
            </div>
          </div>

          {/* List of requests */}
          {filteredRequests.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="portal-requests-list">
              {filteredRequests.map((req) => {
                const statusInfo = getStatusStyle(req.status);
                return (
                  <div 
                    key={req.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4 hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[10px] text-slate-400 font-mono font-bold">{req.id}</span>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${statusInfo.bg}`}>
                          {statusInfo.icon} {req.status}
                        </span>
                      </div>
                      
                      <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm font-sans leading-snug">
                        {req.title}
                      </h3>
                      
                      <p className="text-[11px] font-bold text-slate-500 font-mono">
                        Déposant : {req.applicantName}
                      </p>
                      
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1.5">
                        {req.details}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800/80 pt-3 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                      <span>Déposé le : {req.submittedAt}</span>
                      <span className="text-blue-700 dark:text-blue-400 font-bold uppercase">{req.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
              <p className="text-slate-400 text-sm">Aucun dossier ne correspond à votre filtre de recherche.</p>
            </div>
          )}
        </div>
      )}

      {/* 2. SUBMIT FORM VIEW */}
      {activeTab === 'FORM' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-350">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 md:p-8 shadow-sm">
            {submitSuccess ? (
              <div className="text-center py-8 space-y-4" id="form-submit-success">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto border border-blue-300">
                  <FileCheck size="32" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-sans">Votre dossier a été soumis avec succès !</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Il a été enregistré sous la référence unique <strong className="text-blue-800 font-mono">{newRequestID}</strong>. Nos comités d'examen paritaires (FAO & PAM) l'étudieront sous 15 jours ouvrés.
                </p>
                <div className="pt-4 flex gap-3 justify-center">
                  <button
                    onClick={() => setActiveTab('LIST')}
                    className="px-5 py-2.5 bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
                  >
                    Suivre mon dossier
                  </button>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Déposer une autre demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6" id="portal-submission-form">
                <div>
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans">
                    Formulaire de Dépôt de Projet
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Veuillez renseigner toutes les informations requises pour l'instruction de votre dossier.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                      Coopérative, École ou Nom du Déposant *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Ex: Coopérative Union de Man, École EPP Nord 2"
                      className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                      Type de Programme Sollicité *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as PortalRequest['category'])}
                      className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    >
                      <option value="Semences">Semences Certifiées (Appui FAO)</option>
                      <option value="Assistance Alimentaire">Intégration Cantines Scolaires (Appui PAM)</option>
                      <option value="Formation">Formation Agroforesterie (Appui FAO)</option>
                      <option value="Financement">Micro-Projets Maraîchers (Conjoint)</option>
                      <option value="Autre">Autre assistance technique</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Intitulé synthétique du dossier *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Demande de soutien de semences de maïs face au déficit hydrique"
                    className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Description détaillée et motivation de la demande *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Précisez le nombre de membres ou d'élèves concernés, la localisation exacte des terres, et vos attentes techniques précises..."
                    className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600 leading-relaxed resize-none"
                  />
                </div>

                {/* Upload File Simulation (Required Usability Pattern) */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Pièces Justificatives (Optionnel)
                  </label>
                  <div className="border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-6 text-center hover:bg-slate-50 dark:hover:bg-slate-950/20 transition-colors group">
                    <Upload size="24" className="mx-auto text-slate-400 group-hover:text-blue-700 transition-colors mb-2" />
                    <p className="text-xs text-slate-500 font-medium">Glissez-déposez vos fichiers justificatifs ici, ou cliquez pour parcourir</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-1">Formats acceptés : PDF, JPG, PNG (Max 5 Mo)</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-800 hover:bg-blue-700 text-white font-bold rounded-xl shadow shadow-blue-900/25 flex items-center justify-center gap-2 transition-colors cursor-pointer text-xs uppercase tracking-wider"
                >
                  <Send size="14" /> Soumettre le dossier au Comité
                </button>
              </form>
            )}
          </div>

          {/* Guide sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-4">
              <h4 className="font-extrabold text-slate-800 dark:text-slate-150 text-sm font-sans flex items-center gap-1.5">
                <HelpCircle size="16" className="text-blue-700" /> Instructions de Dépôt
              </h4>
              <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 flex-shrink-0" />
                  <span>Assurez-vous que votre organisation est officiellement enregistrée dans l'annuaire préfectoral.</span>
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 flex-shrink-0" />
                  <span>Pour les cantines, l'école doit fournir un local sain apte à la préparation alimentaire communautaire.</span>
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 flex-shrink-0" />
                  <span>En cas de pièces manquantes, votre statut passera en <strong>"Besoin d'informations"</strong> et vous recevrez un email sous 48h.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 3. LIBRARY VIEW */}
      {activeTab === 'LIBRARY' && (
        <div className="space-y-6 animate-in fade-in duration-350">
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-800 text-xs font-medium text-slate-500">
            Téléchargez les formulaires types et les manuels de formation rédigés par la FAO et le PAM pour optimiser votre éligibilité.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="portal-docs-library">
            {officialDocs.map((doc, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-center justify-between gap-4 hover:border-blue-600/35 transition-colors"
              >
                <div className="flex gap-3 items-center min-w-0">
                  <div className="p-3 bg-red-50 dark:bg-red-950/35 text-red-700 dark:text-red-400 rounded-xl">
                    <FileText size="22" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-slate-800 dark:text-slate-100 text-xs truncate max-w-[280px]">
                      {doc.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                      Extension : {doc.type} | Taille : {doc.size}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => alert(`Téléchargement simulé du fichier "${doc.title}" réussi.`)}
                  className="p-2.5 bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-blue-800 dark:hover:text-blue-400 rounded-xl transition-colors cursor-pointer"
                  title="Télécharger"
                >
                  <Download size="16" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
