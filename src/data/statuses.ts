import type { Status, StatusMeta } from '../types'

export const STATUS_META: Record<Status, StatusMeta> = {
  a_commencer: {
    label: 'À commencer',
    description: "Cette étape n'a pas encore été ouverte.",
    color: '#5A5D38',
    bg: '#F3DF76',
  },
  en_cours: {
    label: 'En cours',
    description: 'Le restaurateur a commencé cette étape.',
    color: '#2D3482',
    bg: '#E4E8FB',
  },
  attente_client: {
    label: 'En attente de votre action',
    description: 'sunday attend une information ou un document de votre part.',
    color: '#72430B',
    bg: '#F0B680',
  },
  en_verification: {
    label: 'En vérification',
    description: 'sunday vérifie ce que vous avez envoyé.',
    color: '#2D3482',
    bg: '#E4E8FB',
  },
  attente_sunday: {
    label: 'En attente de sunday',
    description: 'sunday prépare la suite de votre côté.',
    color: '#2E5158',
    bg: '#8DD8A5',
  },
  attente_pos: {
    label: 'En attente du POS',
    description: 'La connexion avec votre caisse est en attente.',
    color: '#2E5158',
    bg: '#8DD8A5',
  },
  attente_tpe: {
    label: 'En attente du TPE',
    description: 'Votre terminal de paiement est en préparation.',
    color: '#2E5158',
    bg: '#8DD8A5',
  },
  bloque: {
    label: 'Bloqué',
    description: 'Une action est nécessaire pour débloquer cette étape.',
    color: '#6F0C23',
    bg: '#E77171',
  },
  termine: {
    label: 'Terminé',
    description: 'Cette étape est complète.',
    color: '#2E5158',
    bg: '#8DD8A5',
  },
  pret_a_lancer: {
    label: 'Prêt à lancer',
    description: 'Tout est prêt pour le lancement.',
    color: '#400F66',
    bg: '#D0ABED',
  },
  live: {
    label: 'En ligne',
    description: 'Le restaurant utilise sunday.',
    color: '#000000',
    bg: '#F5F5F6',
  },
}

export const DOCUMENT_STATUS_META: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  a_ajouter: { label: 'À ajouter', color: '#5A5D38', bg: '#F3DF76' },
  recu: { label: 'Reçu', color: '#2D3482', bg: '#E4E8FB' },
  en_verification: { label: 'En vérification', color: '#2D3482', bg: '#E4E8FB' },
  valide: { label: 'Validé', color: '#2E5158', bg: '#8DD8A5' },
  a_remplacer: { label: 'À remplacer', color: '#72430B', bg: '#F0B680' },
  bloque: { label: 'Bloqué', color: '#6F0C23', bg: '#E77171' },
}
