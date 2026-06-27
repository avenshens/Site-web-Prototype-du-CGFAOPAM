/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Member, Program, PortalRequest } from './types';

export const membersData: Member[] = [
  {
    id: 'm1',
    name: 'Dr. Kobenan Adjoumani Coulibaly',
    role: 'Président du Comité de Gestion (Représentant d\'État)',
    institution: 'GOUVERNEMENT',
    bio: 'Ancien conseiller technique ministériel, fort de 20 ans d\'expérience dans l\'administration publique et les politiques de souveraineté alimentaire.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256',
    email: 'k.adjoumani@cgfaopam.gouv.ci'
  },
  {
    id: 'm2',
    name: 'Mme Olivia Hantz',
    role: 'Vice-Présidente du CGFAOPAM (Représentante Pays PAM)',
    institution: 'PAM',
    bio: 'Experte internationale en sécurité alimentaire et logistique de secours, elle coordonne les interventions d\'urgence du PAM dans la sous-région depuis 8 ans.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256',
    email: 'olivia.hantz@wfp.org'
  },
  {
    id: 'm3',
    name: 'M. Jean-Alexandre Scaglia',
    role: 'Conseiller Stratégique (Représentant Pays FAO)',
    institution: 'FAO',
    bio: 'Agronome de formation, il pilote les initiatives de développement agricole durable, d\'innovation technologique et de résilience face au changement climatique.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256',
    email: 'jeanalexandre.scaglia@fao.org'
  },
  {
    id: 'm4',
    name: 'Dr. Amadou Diallo',
    role: 'Secrétaire Exécutif de la Coordination',
    institution: 'GOUVERNEMENT',
    bio: 'Chargé d\'assurer le lien opérationnel permanent entre les ministères sectoriels et les agences onusiennes pour la mise en œuvre des plans conjoints.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256',
    email: 'a.diallo@cgfaopam.ci'
  },
  {
    id: 'm5',
    name: 'Mme Fatoumata Sylla',
    role: 'Directrice des Programmes de Nutrition',
    institution: 'PAM',
    bio: 'Spécialiste de la nutrition infantile, elle dirige le déploiement national des cantines scolaires et des programmes de fortification alimentaire.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256&h=256',
    email: 'fatoumata.sylla@wfp.org'
  },
  {
    id: 'm6',
    name: 'M. Marc-Antoine Touré',
    role: 'Expert Technique en Agroforesterie et Semences',
    institution: 'FAO',
    bio: 'Il supervise la validation, le suivi de production et la distribution de semences certifiées résistantes à la sécheresse auprès des coopératives locales.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256',
    email: 'marcantoine.toure@fao.org'
  }
];

export const programsData: Program[] = [
  {
    id: 'p1',
    title: 'Programme de Résilience Agricole et d\'Appui aux Semences (PRAS)',
    description: 'Distribution de semences certifiées à haut rendement et résistantes aux perturbations climatiques.',
    longDescription: 'Le PRAS est une initiative conjointe de premier plan qui vise à renforcer la sécurité semencière des petits exploitants agricoles. Le programme distribue des semences améliorées (riz, maïs, manioc), fournit des équipements de micro-irrigation et offre une formation aux techniques d\'agroécologie pour faire face aux dérèglements climatiques.',
    partner: 'FAO',
    budget: '4.5M USD',
    status: 'Actif',
    beneficiaries: '12 500 exploitants',
    region: 'Nord, Centre et Est',
    iconName: 'Sprout',
    keyAchievements: [
      '12 500 kits agricoles complets distribués en 2025',
      '45 coopératives féminines formées au compostage organique et aux techniques de conservation des sols',
      'Augmentation moyenne mesurée de 28% sur les rendements de maïs et de riz dans les parcelles suivies'
    ]
  },
  {
    id: 'p2',
    title: 'Alimentation Scolaire Intégrée et Cantines Scolaires (ASICS)',
    description: 'Fourniture de repas scolaires quotidiens sains et équilibrés en s\'approvisionnant localement.',
    longDescription: 'Ce programme lutte contre la malnutrition et favorise l\'éducation en garantissant un déjeuner chaud et nutritif à chaque enfant dans les zones vulnérables. En achetant la majorité des denrées directement auprès des coopératives agricoles locales, l\'ASICS stimule également l\'économie rurale et sécurise les revenus des producteurs locaux.',
    partner: 'PAM',
    budget: '6.8M USD',
    status: 'Actif',
    beneficiaries: '145 000 élèves',
    region: 'National (Priorité Ouest et Nord)',
    iconName: 'Apple',
    keyAchievements: [
      'Plus de 18 millions de repas chauds servis à 420 écoles primaires en un an',
      'Hausse globale du taux de rétention scolaire de 12,4%, notamment chez les jeunes filles',
      '3 400 tonnes métriques de maïs et légumineuses achetées directement à 35 coopératives locales partenaires'
    ]
  },
  {
    id: 'p3',
    title: 'Assistance Alimentaire d\'Urgence et Logistique de Crise (AAULC)',
    description: 'Intervention rapide et filets de sécurité nutritionnelle lors d\'inondations ou de soudure difficile.',
    longDescription: 'L\'AAULC déploie des capacités de transport et de distribution alimentaire d\'urgence pour assister les populations subissant des chocs climatiques soudains (inondations, sécheresses prolongées) ou des déplacements. Le programme gère des stocks stratégiques nationaux et assure des transferts monétaires directs pour relancer les marchés locaux.',
    partner: 'PAM',
    budget: '3.2M USD',
    status: 'Actif',
    beneficiaries: '35 000 personnes',
    region: 'Zones frontalières et Bassins fluviaux',
    iconName: 'Truck',
    keyAchievements: [
      'Temps de réponse logistique abaissé à moins de 36 heures suite aux dernières inondations',
      'Distribution de rations complètes (céréales, huiles, suppléments infantiles) à 8 200 familles déplacées',
      'Déploiement réussi de 12 millions de FCFA sous forme de transferts monétaires directs'
    ]
  },
  {
    id: 'p4',
    title: 'Développement de l\'Agroforesterie et Préservation de la Biodiversité',
    description: 'Restauration des sols dégradés par l\'intégration d\'arbres fertilitaires dans les cultures.',
    longDescription: 'Ce projet de la FAO soutient l\'introduction d\'arbres à usages multiples (fertilisation, fourrage, bois-énergie, fruits) au sein des systèmes de grandes cultures comme le cacao ou le café. L\'objectif est d\'améliorer la qualité du sol, de capter le carbone et de fournir des revenus complémentaires (apiculture, fruitiers) aux exploitants.',
    partner: 'FAO',
    budget: '2.4M USD',
    status: 'Actif',
    beneficiaries: '8 000 familles',
    region: 'Sud, Centre-Ouest et Est',
    iconName: 'Trees',
    keyAchievements: [
      'Mise en terre de 480 000 plants d\'espèces indigènes fertilitaires',
      'Création de 60 pépinières communautaires gérées de manière autonome par les villages',
      'Mise en place de 120 ruches pilotes créant une nouvelle filière de "Miel d\'Agroforesterie" labellisée'
    ]
  },
  {
    id: 'p5',
    title: 'Programme d\'Amélioration de la Chaîne de Froid et d\'Élimination des Pertes',
    description: 'Dotation en infrastructures de séchage solaire et de stockage réfrigéré pour limiter le gaspillage.',
    longDescription: 'Lancé conjointement pour optimiser la transition "du champ à l\'assiette", ce projet s\'attaque au défi majeur des pertes post-récolte. Il fournit des silos métalliques familiaux étanches, des séchoirs solaires performants et soutient l\'installation de chambres froides alimentées à l\'énergie solaire pour la conservation des fruits et légumes.',
    partner: 'CONJOINT',
    budget: '3.1M USD',
    status: 'En Planification',
    beneficiaries: '15 000 producteurs',
    region: 'Régions maraîchères et vivrières',
    iconName: 'Warehouse',
    keyAchievements: [
      'Étude d\'impact achevée révélant un potentiel de réduction des pertes de 40%',
      'Cahier des charges finalisé pour l\'acquisition de 2 000 silos de stockage étanches',
      'Sélection de 4 grands marchés régionaux pour l\'implantation des premières chambres froides solaires'
    ]
  }
];

export const statsData = {
  globalIndicators: [
    { label: 'Bénéficiaires Annuels', value: '235K+', unit: 'personnes assistées', trend: '+15% vs 2024' },
    { label: 'Financement Global Mobilisé', value: '20M', unit: 'USD engagés', trend: 'Co-financé FAO / PAM' },
    { label: 'Écoles Alimentées', value: '420', unit: 'cantines scolaires actives', trend: '18M+ repas chauds' },
    { label: 'Producteurs Locaux Partenaires', value: '27K+', unit: 'exploitants formés & équipés', trend: '45% de femmes' }
  ],
  yearlyProgress: [
    { year: '2021', beneficiaries: 120000, foodDistributed: 4200, seedsDistributed: 1500 },
    { year: '2022', beneficiaries: 145000, foodDistributed: 5100, seedsDistributed: 2200 },
    { year: '2023', beneficiaries: 180000, foodDistributed: 6300, seedsDistributed: 3800 },
    { year: '2024', beneficiaries: 210000, foodDistributed: 7800, seedsDistributed: 4900 },
    { year: '2025', beneficiaries: 235000, foodDistributed: 9200, seedsDistributed: 5600 }
  ],
  distributionByPartner: [
    { name: 'Soutien aux Cantines (PAM)', value: 45, color: '#1E40AF' }, // Blue WFP
    { name: 'Résilience Agricole (FAO)', value: 35, color: '#065F46' }, // Green FAO
    { name: 'Urgences Alimentaires (PAM)', value: 12, color: '#2563EB' },
    { name: 'Agroforesterie & Climat (FAO)', value: 8, color: '#047857' }
  ],
  regionalImpact: [
    { region: 'Nord', tonnage: 4500, beneficiaries: 85000, projects: 5 },
    { region: 'Ouest', tonnage: 3100, beneficiaries: 65000, projects: 4 },
    { region: 'Centre', tonnage: 2200, beneficiaries: 42000, projects: 3 },
    { region: 'Est', tonnage: 1100, beneficiaries: 28000, projects: 2 },
    { region: 'Sud', tonnage: 800, beneficiaries: 15000, projects: 2 }
  ]
};

export const defaultRequests: PortalRequest[] = [
  {
    id: 'req-01',
    title: 'Demande d\'appui en semences maraîchères résistantes',
    category: 'Semences',
    status: 'Approuvé',
    submittedAt: '12 Juin 2026',
    applicantName: 'Coopérative Étoile de Korhogo',
    details: 'Demande de 120 kits de semences de tomates, piments et oignons adaptés au climat chaud, ainsi qu\'un appui technique pour la mise en place d\'une pépinière.'
  },
  {
    id: 'req-02',
    title: 'Projet d\'approvisionnement de la cantine scolaire de Duékoué',
    category: 'Assistance Alimentaire',
    status: 'En cours de traitement',
    submittedAt: '20 Juin 2026',
    applicantName: 'Association des Parents d\'Élèves de l\'EPP Duékoué 3',
    details: 'Demande d\'intégration de notre école de 350 élèves dans le programme de cantines scolaires PAM pour l\'année académique prochaine. Nous disposons d\'un local de cuisine opérationnel.'
  },
  {
    id: 'req-03',
    title: 'Formation sur les techniques d\'agroforesterie cacao-ombrage',
    category: 'Formation',
    status: 'Besoin d\'informations',
    submittedAt: '18 Juin 2026',
    applicantName: 'Groupement Agricole de Soubré',
    details: 'Demande de formation pratique pour 50 petits exploitants de cacao sur l\'introduction d\'arbres fertilitaires et de ruches apicoles dans leurs exploitations.'
  }
];
