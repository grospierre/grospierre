// Types cœur du prototype sunday launch.
// Toutes les données associées sont fictives (voir src/data).

export type Tier = 'T1' | 'T2' | 'T3'

export type ProductLine = 'Tips' | 'TPE' | 'QR codes' | 'Réservations' | 'Multi-sites'

export type Status =
  | 'a_commencer'
  | 'en_cours'
  | 'attente_client'
  | 'en_verification'
  | 'attente_sunday'
  | 'attente_pos'
  | 'attente_tpe'
  | 'bloque'
  | 'termine'
  | 'pret_a_lancer'
  | 'live'

export interface StatusMeta {
  label: string
  description: string
  color: string
  bg: string
}

export type OnboardingStepId = 'admin' | 'form' | 'tpe' | 'configuration'

export interface OnboardingStep {
  id: OnboardingStepId
  title: string
  description: string
  status: Status
  progress: number
  nextAction: string
  etaMinutes: number
  href: string
}

export type TaskCategory =
  | 'admin'
  | 'documents'
  | 'menu'
  | 'identite'
  | 'tpe'
  | 'pos'
  | 'tips'
  | 'configuration'

export interface OnboardingTask {
  id: string
  category: TaskCategory
  label: string
  status: Status
  owner: 'client' | 'sunday' | 'partenaire'
  moduleId?: ModuleId
}

export type DocumentStatus =
  | 'a_ajouter'
  | 'recu'
  | 'en_verification'
  | 'valide'
  | 'a_remplacer'
  | 'bloque'

export interface RestaurantDocument {
  id: string
  name: string
  type: string
  status: DocumentStatus
  updatedAt: string
  errorMessage?: string
}

export type TPEStatus =
  | 'commande'
  | 'en_preparation'
  | 'expedie'
  | 'livre'
  | 'a_configurer'
  | 'test_requis'
  | 'pret'

export interface TPEDevice {
  id: string
  name: string
  model: string
  status: TPEStatus
  serialMasked: string
  nextAction: string
}

export type POSProvider = "L'Addition" | 'Zelty' | 'Tiller' | 'Lightspeed'

export interface POSConnection {
  provider: POSProvider
  status: 'non_connecte' | 'en_attente' | 'confirmee'
}

export type ModuleId =
  | 'restaurant'
  | 'cafe'
  | 'bar'
  | 'brasserie'
  | 'terrasse'
  | 'salle_privee'
  | 'espace_evenementiel'
  | 'comptoir'
  | 'reservations'
  | 'plusieurs_salles'
  | 'plusieurs_sites'
  | 'pos'
  | 'tpe'
  | 'tips'
  | 'qr_codes'
  | 'wifi'
  | 'climatisation'

export interface ConfigModule {
  id: ModuleId
  label: string
  description: string
  icon: string
}

export type NotificationPriority = 'basse' | 'normale' | 'haute'

export interface AppNotification {
  id: string
  message: string
  detail?: string
  date: string
  priority: NotificationPriority
  read: boolean
  cta?: string
  href?: string
}

export interface ActivityEntry {
  id: string
  date: string
  label: string
  author: 'client' | 'sunday' | 'système'
}

export interface Restaurant {
  id: string
  name: string
  type: string
  city: string
  tier: Tier
  products: ProductLine[]
  pos: POSProvider
  siteCount: number
  tpeCount: number
  targetLaunchDate: string
  progress: number
  contactName: string
  contactEmail: string
  contactPhone: string
  siren?: string
  raisonSociale?: string
  formeJuridique?: string
  representantLegal?: string
  ribLast4?: string
  address: string
}

export type AccountStage = OnboardingStepId

export interface Account {
  id: string
  restaurant: Restaurant
  stage: AccountStage
  status: Status
  signedAt: string
  lastActivityAt: string
  reminderCount: number
  risk: 'faible' | 'moyen' | 'eleve'
  blocker?: string
  documents: RestaurantDocument[]
  tpeDevices: TPEDevice[]
  posConnection: POSConnection
  checkoutStatus: 'a_configurer' | 'en_cours' | 'valide'
  tipsStatus: 'a_configurer' | 'en_cours' | 'valide'
  internalNotes: ActivityEntry[]
}
