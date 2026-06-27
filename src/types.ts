/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenType = 'home' | 'members' | 'programs' | 'stats' | 'portal' | 'contact';

export interface Member {
  id: string;
  name: string;
  role: string;
  institution: 'FAO' | 'PAM' | 'GOUVERNEMENT' | 'TECHNIQUE';
  bio: string;
  imageUrl: string;
  email?: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  partner: 'FAO' | 'PAM' | 'CONJOINT';
  budget: string;
  status: 'Actif' | 'En Planification' | 'Terminé';
  beneficiaries: string;
  region: string;
  iconName: string;
  keyAchievements: string[];
}

export interface PortalRequest {
  id: string;
  title: string;
  category: 'Semences' | 'Financement' | 'Assistance Alimentaire' | 'Formation' | 'Autre';
  status: 'En cours de traitement' | 'Approuvé' | 'Besoin d\'informations' | 'Rejeté';
  submittedAt: string;
  applicantName: string;
  details: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}
