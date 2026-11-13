export interface Answers {
  spaces: string[]
  indoorTables?: number
  terraceTables?: number
  servers?: number
  posSoftware?: string
  posEmail?: string
  posPassword?: string
  partnerCode?: string
  wantsQr: boolean
  standType?: string
  wifiName?: string
  wifiPassword?: string
  englishBackSide?: boolean
  logo?: string
  colorCode?: string
  fontName?: string
  menuFile?: string
  tipsResponsible?: string
  tipsSplit?: string
  tipsTeam: string[]
  paymentMethods: string[]
  merchantId?: string
  productionServer?: string
  companyName?: string
  siren?: string
  legalStructure?: string
  repFirstName?: string
  repLastName?: string
  idDocument?: string
  kbis?: string
  rib?: string
}

export const EMPTY_ANSWERS: Answers = {
  spaces: ['indoor', 'terrace', 'bar'],
  servers: 6,
  wantsQr: true,
  paymentMethods: [],
  tipsTeam: ['Camille Bertrand', 'Nadia Diop', 'Yanis Cherif'],
}

export interface WizardState {
  answers: Answers
  completedSteps: string[]
}

export const EMPTY_STATE: WizardState = {
  answers: EMPTY_ANSWERS,
  completedSteps: [],
}
