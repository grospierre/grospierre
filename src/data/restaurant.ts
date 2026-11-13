import type {
  Restaurant,
  OnboardingStep,
  RestaurantDocument,
  TPEDevice,
  AppNotification,
  ActivityEntry,
  OnboardingTask,
} from '../types'

export const MY_RESTAURANT: Restaurant = {
  id: 'rst_canal',
  name: 'La Table du Canal',
  type: 'Restaurant',
  city: 'Paris',
  tier: 'T3',
  products: ['Tips', 'TPE'],
  pos: "L'Addition",
  siteCount: 1,
  tpeCount: 2,
  targetLaunchDate: '2026-09-15',
  progress: 42,
  contactName: 'Camille Bertrand',
  contactEmail: 'camille@latableducanal.fr',
  contactPhone: '06 12 34 56 78',
  address: '14 quai de Valmy, 75010 Paris',
  siren: '812 345 678',
  raisonSociale: 'SARL La Table du Canal',
  formeJuridique: 'SARL',
  representantLegal: 'Camille Bertrand',
  ribLast4: '4821',
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'admin',
    title: 'Admin',
    description: 'Vos informations légales et vos documents.',
    status: 'en_cours',
    progress: 60,
    nextAction: 'Ajouter votre RIB',
    etaMinutes: 5,
    href: '/onboarding/admin',
  },
  {
    id: 'form',
    title: 'Form',
    description: 'Votre menu et le style de votre espace.',
    status: 'en_cours',
    progress: 35,
    nextAction: 'Importer votre menu',
    etaMinutes: 10,
    href: '/onboarding/menu',
  },
  {
    id: 'tpe',
    title: 'TPE',
    description: 'Vos terminaux de paiement.',
    status: 'attente_sunday',
    progress: 20,
    nextAction: 'Confirmer la livraison',
    etaMinutes: 3,
    href: '/onboarding/tpe',
  },
  {
    id: 'configuration',
    title: 'Configuration',
    description: 'POS, Tips et derniers réglages.',
    status: 'a_commencer',
    progress: 0,
    nextAction: 'Connecter votre POS',
    etaMinutes: 8,
    href: '/onboarding/pos',
  },
]

export const INITIAL_TASKS: OnboardingTask[] = [
  { id: 'tsk_nom', category: 'admin', label: 'Confirmer le nom du restaurant', status: 'termine', owner: 'client' },
  { id: 'tsk_adresse', category: 'admin', label: "Confirmer l'adresse", status: 'termine', owner: 'client' },
  { id: 'tsk_contact', category: 'admin', label: 'Confirmer le contact', status: 'termine', owner: 'client' },
  { id: 'tsk_siren', category: 'admin', label: 'Confirmer le SIREN', status: 'termine', owner: 'client' },
  { id: 'tsk_forme', category: 'admin', label: 'Confirmer la forme juridique', status: 'termine', owner: 'client' },
  { id: 'tsk_rib', category: 'documents', label: 'Ajouter votre RIB', status: 'attente_client', owner: 'client' },
  { id: 'tsk_kbis', category: 'documents', label: 'Vérifier le KBIS', status: 'en_verification', owner: 'sunday' },
  { id: 'tsk_id', category: 'documents', label: "Pièce d'identité du représentant", status: 'bloque', owner: 'client' },
  { id: 'tsk_menu', category: 'menu', label: 'Importer le menu', status: 'attente_client', owner: 'client' },
  { id: 'tsk_brand', category: 'identite', label: "Ajouter le logo et les photos", status: 'a_commencer', owner: 'client' },
  { id: 'tsk_tpe_addr', category: 'tpe', label: "Confirmer l'adresse de livraison", status: 'attente_client', owner: 'client' },
  { id: 'tsk_tpe_prep', category: 'tpe', label: 'Préparer les terminaux', status: 'attente_sunday', owner: 'sunday' },
  { id: 'tsk_pos', category: 'pos', label: "Connecter L'Addition", status: 'a_commencer', owner: 'client' },
  { id: 'tsk_tips', category: 'tips', label: 'Configurer la répartition des pourboires', status: 'a_commencer', owner: 'client' },
]

export const DOCUMENTS: RestaurantDocument[] = [
  { id: 'doc_kbis', name: 'KBIS', type: 'Justificatif légal', status: 'en_verification', updatedAt: '2026-08-18T09:12:00Z' },
  {
    id: 'doc_id',
    name: "Pièce d'identité",
    type: 'Représentant légal',
    status: 'a_remplacer',
    updatedAt: '2026-08-15T14:32:00Z',
    errorMessage: 'Le document est illisible. Ajoutez une photo plus nette.',
  },
  { id: 'doc_rib', name: 'RIB', type: 'Coordonnées bancaires', status: 'a_ajouter', updatedAt: '2026-08-10T10:00:00Z' },
  { id: 'doc_statuts', name: 'Statuts de la société', type: 'Justificatif légal', status: 'valide', updatedAt: '2026-08-05T11:20:00Z' },
]

export const TPE_DEVICES: TPEDevice[] = [
  { id: 'tpe_1', name: 'Terminal salle', model: 'sunday TPE S1', status: 'en_preparation', serialMasked: '•••• •••• 4471', nextAction: "Confirmer l'adresse de livraison" },
  { id: 'tpe_2', name: 'Terminal comptoir', model: 'sunday TPE S1', status: 'commande', serialMasked: '•••• •••• 9032', nextAction: 'En attente de préparation' },
]

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_rib',
    message: 'Il vous manque uniquement votre RIB.',
    detail: "Ajoutez votre RIB pour débloquer l'étape Admin.",
    date: '2026-08-20T08:30:00Z',
    priority: 'haute',
    read: false,
    cta: 'Ajouter le document',
    href: '/onboarding/admin',
  },
  {
    id: 'notif_menu',
    message: 'Votre menu est importé. Vérifiez les prix avant de continuer.',
    date: '2026-08-19T16:00:00Z',
    priority: 'normale',
    read: false,
    cta: 'Vérifier le menu',
    href: '/onboarding/menu',
  },
  {
    id: 'notif_pos',
    message: 'Votre POS attend une action.',
    detail: "Connectez L'Addition pour continuer la configuration.",
    date: '2026-08-18T11:00:00Z',
    priority: 'normale',
    read: true,
    cta: 'Connecter le POS',
    href: '/onboarding/pos',
  },
  {
    id: 'notif_tpe',
    message: 'Votre TPE est prêt à être testé.',
    date: '2026-08-17T09:45:00Z',
    priority: 'normale',
    read: true,
    cta: 'Tester le terminal',
    href: '/onboarding/tpe',
  },
  {
    id: 'notif_launch',
    message: 'Votre date de lancement approche.',
    detail: 'Objectif : 15 septembre 2026.',
    date: '2026-08-14T09:00:00Z',
    priority: 'basse',
    read: true,
  },
]

export const ACTIVITY: ActivityEntry[] = [
  { id: 'act_1', date: '2026-08-20T08:30:00Z', label: 'Relance envoyée : RIB manquant', author: 'système' },
  { id: 'act_2', date: '2026-08-19T16:00:00Z', label: 'Menu importé automatiquement', author: 'système' },
  { id: 'act_3', date: '2026-08-18T09:12:00Z', label: 'KBIS reçu, en vérification', author: 'client' },
  { id: 'act_4', date: '2026-08-15T14:32:00Z', label: "Pièce d'identité refusée : photo illisible", author: 'sunday' },
  { id: 'act_5', date: '2026-08-10T10:00:00Z', label: 'Dossier créé après signature', author: 'système' },
]
