import type { Answers, SectionDef } from './types'

const filled = (v: unknown) => {
  if (Array.isArray(v)) return v.length > 0
  if (typeof v === 'number') return v > 0
  return !!v
}

export const SECTIONS: SectionDef[] = [
  { id: 'establishment', label: 'Establishment type', stepId: 'establishment', required: true, isFilled: (a) => filled(a.establishmentType) },
  { id: 'spaces', label: 'Spaces', stepId: 'spaces', required: true, isFilled: (a) => filled(a.spaces) },
  { id: 'floorplan', label: 'Floor plan & tables', stepId: 'floorplan', required: true, isFilled: (a) => filled(a.indoorTables) },
  { id: 'team', label: 'Team', stepId: 'team', required: true, isFilled: (a) => filled(a.servers) },
  {
    id: 'pos',
    label: 'POS connection',
    stepId: 'pos',
    required: true,
    requiredNote: 'Required to activate payments',
    isFilled: (a) => filled(a.posSoftware) && filled(a.posEmail) && filled(a.posPassword) && filled(a.partnerCode),
    subFields: [
      { label: 'POS software', isFilled: (a) => filled(a.posSoftware) },
      { label: 'Admin backoffice email', isFilled: (a) => filled(a.posEmail) },
      { label: 'Admin backoffice password', isFilled: (a) => filled(a.posPassword) },
      { label: 'Partner code', isFilled: (a) => filled(a.partnerCode) },
    ],
  },
  {
    id: 'tablenumbers',
    label: 'Table numbers',
    stepId: 'tablenumbers',
    required: false,
    isFilled: (a) => filled(a.tableNumbers),
    subFields: [{ label: 'Table numbers', isFilled: (a) => filled(a.tableNumbers) }],
  },
  {
    id: 'charter',
    label: 'Graphic charter',
    stepId: 'charter',
    required: true,
    isFilled: (a) => filled(a.logo),
    subFields: [
      { label: 'Logo', isFilled: (a) => filled(a.logo) },
      { label: 'Alternate logo', isFilled: (a) => filled(a.alternateLogo) },
      { label: 'Color code', isFilled: (a) => filled(a.colorCode) },
      { label: 'Font name', isFilled: (a) => filled(a.fontName) },
    ],
  },
  {
    id: 'qr',
    label: 'QR code & wifi',
    stepId: 'qr',
    required: true,
    isFilled: (a) => filled(a.standType) && filled(a.wifiName) && filled(a.wifiPassword),
    subFields: [
      { label: 'Stand type', isFilled: (a) => filled(a.standType) },
      { label: 'Wifi network name', isFilled: (a) => filled(a.wifiName) },
      { label: 'Wifi password', isFilled: (a) => filled(a.wifiPassword) },
      { label: 'English back side', isFilled: () => true },
    ],
  },
  {
    id: 'payment',
    label: 'Payment methods',
    stepId: 'payment',
    required: false,
    isFilled: (a) => filled(a.paymentMethods),
    subFields: [{ label: 'Selected methods', isFilled: (a) => filled(a.paymentMethods) }],
  },
  {
    id: 'terminal',
    label: 'Card terminal information',
    stepId: 'terminal',
    required: true,
    isFilled: (a) => filled(a.merchantId) && filled(a.productionServer),
    subFields: [
      { label: 'Merchant ID', isFilled: (a) => filled(a.merchantId) },
      { label: 'Production server', isFilled: (a) => filled(a.productionServer) },
    ],
  },
  {
    id: 'legal',
    label: 'Legal information',
    stepId: 'legal',
    required: true,
    requiredNote: 'Required to activate payments',
    isFilled: (a) => filled(a.companyName) && filled(a.siren) && filled(a.legalStructure),
  },
  { id: 'legalrep', label: 'Legal representative', stepId: 'legalrep', required: true, isFilled: (a) => filled(a.repFirstName) && filled(a.repLastName) },
  { id: 'iddoc', label: 'ID document', stepId: 'iddoc', required: true, isFilled: (a) => filled(a.idDocument) },
  { id: 'kbis', label: 'KBIS', stepId: 'kbis', required: true, isFilled: (a) => filled(a.kbis) },
  { id: 'rib', label: 'Bank details (RIB)', stepId: 'rib', required: true, isFilled: (a) => filled(a.rib) },
  { id: 'tips', label: 'Tips', stepId: 'tips', required: true, isFilled: (a) => filled(a.tipsResponsible) },
  { id: 'menu', label: 'Menu', stepId: 'menu', required: false, isFilled: (a) => filled(a.menuFile) },
  { id: 'visual', label: 'Visual identity', stepId: 'visual', required: true, isFilled: (a) => filled(a.visualLogo) },
]

export function sectionStatusLabel(section: SectionDef, a: Answers): string {
  if (section.isFilled(a)) return 'Complete'
  return section.required ? 'Missing' : 'Not provided'
}

export function overallProgress(a: Answers): number {
  const done = SECTIONS.filter((s) => s.isFilled(a)).length
  return Math.round((done / SECTIONS.length) * 100)
}
