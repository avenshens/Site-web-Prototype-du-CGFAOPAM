/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, ArrowRight, ShieldCheck, Landmark } from 'lucide-react';

export default function Contact() {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [subject, setSubject] = useState('Général');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    // Simulate API call success
    setIsSubmitted(true);
    
    // Reset Form
    setName('');
    setEmail('');
    setOrg('');
    setMessage('');
  };

  const offices = [
    {
      city: "Yaoundé (Bureau National)",
      address: "Face CRTV Radio, Yaoundé, Cameroun",
      phone: "+237 656 543 174",
      email: "contact@cgfaopam.gouv.ci"
    },
    {
      city: "Garoua (Antenne Nord)",
      address: "Quartier Administratif, face à la Préfecture de Région, Gaoura",
      phone: "+237 656 543 174",
      email: "antenne.nord@cgfaopam.ci"
    },
    {
      city: "Bertoua (Antenne Ouest)",
      address: "Secteur EPP Commerce, Route de Biankouma, Bertoua",
      phone: "+237 656 543 174",
      email: "antenne.ouest@cgfaopam.ci"
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500" id="screen-contact">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-md border border-blue-900/40">
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-amber-400/5 blur-3xl rounded-full" />
        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight font-sans">
            Contact & Bureaux Locaux
          </h1>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed">
            Une question sur un dossier en cours ? Envie de nouer un partenariat ou de signaler un sinistre agricole ? Nos conseillers basés à Abidjan et dans nos antennes régionales sont à votre entière disposition.
          </p>
        </div>
      </div>

      {/* Grid: Contact Info & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Contact Coordinates and offices */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 shadow-sm space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans">
                Coordonnées Générales
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-mono">Nos canaux officiels d'administration centrale</p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3.5 items-start text-xs text-slate-600 dark:text-slate-400">
                <div className="p-2 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-lg flex-shrink-0">
                  <Phone size="14" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-slate-400 block uppercase font-bold">Standard Téléphonique</span>
                  <a href="tel:+2252720214560" className="font-bold text-slate-850 dark:text-slate-200 hover:underline mt-0.5 block">+237 656 543 174 </a>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Lundi au Vendredi : 08:00 - 16:30</span>
                </div>
              </div>

              <div className="flex gap-3.5 items-start text-xs text-slate-600 dark:text-slate-400">
                <div className="p-2 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-lg flex-shrink-0">
                  <Mail size="14" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-slate-400 block uppercase font-bold">Courriel Électronique</span>
                  <a href="mailto:contact@cgfaopam.gouv.ci" className="font-bold text-slate-850 dark:text-slate-200 hover:underline mt-0.5 block">contact@cgfaopam.gouv.ci</a>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Réponse garantie sous 24 heures ouvrées</span>
                </div>
              </div>

              <div className="flex gap-3.5 items-start text-xs text-slate-600 dark:text-slate-400">
                <div className="p-2 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-lg flex-shrink-0">
                  <MapPin size="14" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-slate-400 block uppercase font-bold">Siège Central</span>
                  <span className="font-bold text-slate-850 dark:text-slate-200 mt-0.5 block">Immeuble de la Coopération d'État</span>
                  <span className="text-[11px] leading-relaxed block mt-0.5">Sis face CRTV Radio, Yaoundé, Cameroun.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Regional Offices */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div>
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans">
                Antennes Régionales
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-mono">Nos représentations pour l'appui agricole de proximité</p>
            </div>

            <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800/60">
              {offices.slice(1).map((off, i) => (
                <div key={i} className="pt-4 first:pt-0 space-y-1 text-xs">
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">{off.city}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">{off.address}</p>
                  <p className="text-[11px] font-mono text-slate-400 pt-1">Standard: {off.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-155 dark:border-slate-800 p-6 md:p-8 shadow-sm flex flex-col justify-between h-full">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 my-auto" id="contact-submit-success">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto border border-blue-300">
                  <ShieldCheck size="32" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-sans">Message envoyé avec succès !</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Merci de nous avoir contactés. Votre message a été transmis au secrétariat technique du CGFAOPAM. Nous reviendrons vers vous dans les plus brefs délais.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-colors"
                  >
                    Envoyer un nouveau message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-submission-form">
                <div>
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans flex items-center gap-2">
                    <Landmark size="18" className="text-blue-700" /> Écrire au Comité de Direction
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Formulaire officiel de transmission de courriels administratifs</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Nom Complet *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Kouamé Koffi Albert"
                      className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Adresse de Messagerie *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ex: k.albert@exemple.ci"
                      className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Organisation / Coopérative (Optionnel)</label>
                    <input
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="Ex: Coopérative Maraîchère de Bouaké"
                      className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Sujet du Message *</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    >
                      <option value="Général">Demande de Renseignement Générale</option>
                      <option value="Partenariat">Proposition de Coopération ou Partenariat</option>
                      <option value="Dossier">Question sur un Dossier de Demande en Cours</option>
                      <option value="Signalement">Signalement d'une Urgence Alimentaire Locale</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Message / Requête *</label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Saisissez en détail les motifs de votre prise de contact..."
                    className="w-full bg-slate-55 dark:bg-slate-950 text-slate-800 dark:text-slate-100 rounded-xl px-4 py-2.5 text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-600 leading-relaxed resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-800 hover:bg-blue-700 text-white font-bold rounded-xl shadow shadow-blue-900/25 flex items-center justify-center gap-2 transition-colors cursor-pointer text-xs uppercase tracking-wider"
                >
                  <Send size="14" /> Transmettre le message
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
