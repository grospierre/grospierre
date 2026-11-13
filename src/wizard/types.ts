export interface Answers {
  establishmentType?: string
  spaces: string[]
  indoorTables?: number
  terraceTables?: number
  servers?: number
  posSoftware?: string
  posEmail?: string
  posPassword?: string
  partnerCode?: string
  contactEmail?: string
  contactPhone?: string
  tableNumbers?: string
  logo?: string
  alternateLogo?: string
  colorCode?: string
  fontName?: string
  standType?: string
  englishBackSide?: boolean
  wifiName?: string
  wifiPassword?: string
  paymentMethods: string[]
  merchantId?: string
  productionServer?: string
  companyName?: string
  siren?: string
  legalStructure?: string
  repFirstName?: string
  repLastName?: string
  repDob?: string
  repNationality?: string
  idDocument?: string
  kbis?: string
  rib?: string
  tipsEnabled?: boolean
  tipsResponsible?: string
  tipsSplit?: string
  tipsTeam: string[]
  menuFile?: string
  visualLogo?: string
  visualPhotos?: number
  accentColor?: string
  menuFont?: string
  displayMode?: 'light' | 'dark'
}

export const EMPTY_ANSWERS: Answers = {
  spaces: ['indoor', 'terrace', 'bar'],
  servers: 6,
  paymentMethods: [],
  tipsTeam: ['Camille Bertrand', 'Nadia Diop', 'Yanis Cherif'],
  accentColor: '#FF17E9',
  menuFont: 'modern',
  displayMode: 'light',
}

export type SectionStatus = 'complete' | 'missing' | 'not_provided'

export interface SectionDef {
  id: string
  label: string
  stepId: string
  required: boolean
  isFilled: (a: Answers) => boolean
  subFields?: { label: string; isFilled: (a: Answers) => boolean }[]
  requiredNote?: string
}
