import type { ReactNode } from 'react'
import type { Answers } from './types'
import { Field, TextInput, IconGrid, Stepper, FileDrop, Toggle, PillSelect } from './ui'
import { FloorPlan } from './FloorPlan'

export interface StepDef {
  id: string
  label: string
  /** When false, the step is skipped entirely (not shown in the checklist or the flow). */
  isApplicable: (a: Answers) => boolean
  /** Excluded from the progress percentage even though it's part of the journey. */
  excludeFromProgress?: boolean
  render: (a: Answers, set: (patch: Partial<Answers>) => void) => ReactNode
}

const SPACE_OPTIONS = [
  { id: 'indoor', label: 'Indoor dining room', icon: '🪟' },
  { id: 'terrace', label: 'Terrace', icon: '☀️' },
  { id: 'bar', label: 'Bar', icon: '🍸' },
  { id: 'counter', label: 'Counter', icon: '🧾' },
  { id: 'private', label: 'Private room', icon: '🚪' },
  { id: 'event', label: 'Event space', icon: '✨' },
  { id: 'rooftop', label: 'Rooftop', icon: '🏙️' },
  { id: 'garden', label: 'Garden', icon: '🌿' },
]

const QR_STANDS = [
  { id: 'wood', label: 'A7 Wood', icon: '🟫' },
  { id: 'acrylic', label: 'A7 Acrylic', icon: '🟦' },
  { id: 'block', label: 'Acrylic Block', icon: '◻️' },
  { id: 'sticker', label: 'Epoxy Sticker', icon: '⭕' },
]

const PAYMENT_METHODS = [
  { id: 'intl', label: 'International cards', icon: '💳' },
  { id: 'edenred', label: 'Edenred / Up / Bimpli / Sodexo', caption: 'Conecs', icon: '💳' },
  { id: 'swile', label: 'Swile', icon: '💳' },
  { id: 'ancv', label: 'ANCV', caption: 'Card terminal only', icon: '💳' },
  { id: 'amex', label: 'AMEX cards', icon: '💳' },
]

const LEGAL_STRUCTURES = [
  { id: 'sarl', label: 'SARL' },
  { id: 'sas', label: 'SAS' },
  { id: 'sasu', label: 'SASU' },
  { id: 'eurl', label: 'EURL' },
  { id: 'sole', label: 'Sole proprietorship' },
  { id: 'other', label: 'Other' },
]

function toggleInList(list: string[], id: string) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

export const STEPS: StepDef[] = [
  {
    id: 'spaces',
    label: 'Spaces',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">What spaces do you have?</h1>
        <p className="mb-6 text-stone">Select everything that applies. They'll appear on your restaurant's floor plan.</p>
        <IconGrid options={SPACE_OPTIONS} selected={a.spaces} multi onToggle={(id) => set({ spaces: toggleInList(a.spaces, id) })} />
      </>
    ),
  },
  {
    id: 'servers',
    label: 'Number of servers',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">How many servers work the floor?</h1>
        <p className="mb-6 text-stone">This helps us prepare your setup.</p>
        <Stepper label="Servers" hint="Number of people on the floor" value={a.servers ?? 0} onChange={(v) => set({ servers: v })} />
      </>
    ),
  },
  {
    id: 'pos',
    label: 'Checkout details',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">Connect your POS system</h1>
        <p className="mb-6 text-stone">Let's connect your point-of-sale software to sunday.</p>
        <div className="space-y-4">
          <Field label="Which POS software do you use?">
            <TextInput placeholder="Search for a POS software" value={a.posSoftware ?? ''} onChange={(e) => set({ posSoftware: e.target.value })} />
          </Field>
          <Field label="Admin backoffice email">
            <TextInput placeholder="admin@restaurant.com" value={a.posEmail ?? ''} onChange={(e) => set({ posEmail: e.target.value })} />
          </Field>
          <Field label="Admin backoffice password" hint="Only used to establish the connection, stays confidential.">
            <TextInput type="password" value={a.posPassword ?? ''} onChange={(e) => set({ posPassword: e.target.value })} />
          </Field>
          <Field label="Partner integration code">
            <TextInput placeholder="E.g. SUN-2K9X7A" value={a.partnerCode ?? ''} onChange={(e) => set({ partnerCode: e.target.value })} />
          </Field>
        </div>
      </>
    ),
  },
  {
    id: 'floorplan',
    label: 'Floor plan',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">Let's build your restaurant</h1>
        <p className="mb-6 text-stone">Add tables — they appear on the plan in real time.</p>
        <FloorPlan spaces={a.spaces} indoorTables={a.indoorTables ?? 0} />
        <div className="mt-4 space-y-3">
          <Stepper label="Indoor tables" hint="Indoor dining room — 15 maximum" value={a.indoorTables ?? 0} max={15} onChange={(v) => set({ indoorTables: v })} />
          {a.spaces.includes('terrace') && (
            <Stepper label="Terrace tables" hint="Terrace — 10 maximum" value={a.terraceTables ?? 0} max={10} onChange={(v) => set({ terraceTables: v })} />
          )}
        </div>
      </>
    ),
  },
  {
    id: 'qr',
    label: 'QR code',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">QR codes for your tables</h1>
        <p className="mb-6 text-stone">Optional — your clients scan a code at the table to see the menu and pay.</p>
        <div className="mb-5 flex items-center justify-between rounded-xl border border-mist px-4 py-3">
          <span className="text-sm">Enable QR codes for your tables</span>
          <Toggle checked={a.wantsQr} onChange={(v) => set({ wantsQr: v })} label="Enable QR codes" />
        </div>
        {a.wantsQr && (
          <div className="animate-fade-in space-y-5">
            <IconGrid columns={2} options={QR_STANDS} selected={a.standType ? [a.standType] : []} multi={false} onToggle={(id) => set({ standType: id })} />
            <div className="flex items-center justify-between rounded-xl border border-mist px-4 py-3">
              <span className="text-sm">English back side</span>
              <Toggle checked={!!a.englishBackSide} onChange={(v) => set({ englishBackSide: v })} label="English back side" />
            </div>
            <Field label="Wifi network name" hint="Optional">
              <TextInput placeholder="Network name" value={a.wifiName ?? ''} onChange={(e) => set({ wifiName: e.target.value })} />
            </Field>
            <Field label="Wifi password" hint="Optional">
              <TextInput value={a.wifiPassword ?? ''} onChange={(e) => set({ wifiPassword: e.target.value })} />
            </Field>
          </div>
        )}
      </>
    ),
  },
  {
    id: 'charter',
    label: 'Graphic charter',
    isApplicable: (a) => a.wantsQr,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">Your graphic charter</h1>
        <p className="mb-6 text-stone">A first draft of your QR code design. Optional, and not required in every market.</p>
        <div className="space-y-5">
          <Field label="Logo" hint="Optional">
            <FileDrop value={a.logo} onUpload={(name) => set({ logo: name })} />
          </Field>
          <Field label="Color code" hint="Optional">
            <TextInput placeholder="#XXXXXX" value={a.colorCode ?? ''} onChange={(e) => set({ colorCode: e.target.value })} />
          </Field>
          <Field label="Font name" hint="Optional">
            <TextInput placeholder="E.g. Futura, Garamond..." value={a.fontName ?? ''} onChange={(e) => set({ fontName: e.target.value })} />
          </Field>
        </div>
      </>
    ),
  },
  {
    id: 'menu',
    label: 'Menu',
    isApplicable: () => true,
    excludeFromProgress: true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">Let's import your menu</h1>
        <p className="mb-6 text-stone">Used on your payment page and your QR codes. Optional — you can finish setup without it.</p>
        <FileDrop value={a.menuFile} onUpload={(name) => set({ menuFile: name })} hint="or drag and drop your menu (PDF)" />
      </>
    ),
  },
  {
    id: 'tips',
    label: 'Tips manager',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">Who manages tips?</h1>
        <p className="mb-6 text-stone">Set the manager, the split rule, and your team.</p>
        <div className="space-y-5">
          <Field label="Tips manager">
            <TextInput placeholder="Camille Bertrand" value={a.tipsResponsible ?? ''} onChange={(e) => set({ tipsResponsible: e.target.value })} />
          </Field>
          <Field label="Distribution rule">
            <PillSelect
              options={[
                { id: 'equal', label: 'Equal split' },
                { id: 'hours', label: 'Pro-rata by hours' },
                { id: 'role', label: 'By role' },
              ]}
              selected={a.tipsSplit ?? 'equal'}
              onSelect={(id) => set({ tipsSplit: id })}
            />
          </Field>
          <Field label="Team">
            <div className="space-y-2">
              {a.tipsTeam.map((member) => (
                <div key={member} className="rounded-xl border border-mist px-3 py-2 text-sm">{member}</div>
              ))}
              <button type="button" onClick={() => set({ tipsTeam: [...a.tipsTeam, `Team member ${a.tipsTeam.length + 1}`] })} className="text-sm underline">
                Add
              </button>
            </div>
          </Field>
        </div>
      </>
    ),
  },
  {
    id: 'checkout',
    label: 'Checkout',
    isApplicable: () => true,
    render: (a, set) => (
      <>
        <h1 className="mb-1 text-2xl">Checkout</h1>
        <p className="mb-6 text-stone">Payment methods, terminal, company and identity documents — all in one place.</p>

        <div className="space-y-8">
          <div>
            <p className="mb-3 text-sm">Payment methods you accept</p>
            <IconGrid options={PAYMENT_METHODS} selected={a.paymentMethods} multi onToggle={(id) => set({ paymentMethods: toggleInList(a.paymentMethods, id) })} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Merchant ID">
              <TextInput placeholder="17 digits" value={a.merchantId ?? ''} onChange={(e) => set({ merchantId: e.target.value })} />
            </Field>
            <Field label="Production server">
              <TextInput placeholder="PROD XXX" value={a.productionServer ?? ''} onChange={(e) => set({ productionServer: e.target.value })} />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Company name">
              <TextInput value={a.companyName ?? 'SARL LA TABLE DU CANAL'} onChange={(e) => set({ companyName: e.target.value })} />
            </Field>
            <Field label="SIREN">
              <TextInput value={a.siren ?? '904 221 337'} onChange={(e) => set({ siren: e.target.value })} />
            </Field>
          </div>
          <Field label="Legal structure">
            <PillSelect options={LEGAL_STRUCTURES} selected={a.legalStructure ?? 'sarl'} onSelect={(id) => set({ legalStructure: id })} />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Legal representative — first name">
              <TextInput value={a.repFirstName ?? ''} onChange={(e) => set({ repFirstName: e.target.value })} />
            </Field>
            <Field label="Legal representative — last name">
              <TextInput value={a.repLastName ?? ''} onChange={(e) => set({ repLastName: e.target.value })} />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="ID document">
              <FileDrop value={a.idDocument} onUpload={(name) => set({ idDocument: name })} label="Upload" hint="" />
            </Field>
            <Field label="KBIS">
              <FileDrop value={a.kbis} onUpload={(name) => set({ kbis: name })} label="Upload" hint="" />
            </Field>
            <Field label="Bank details (RIB)">
              <FileDrop value={a.rib} onUpload={(name) => set({ rib: name })} label="Upload" hint="" />
            </Field>
          </div>
        </div>
      </>
    ),
  },
]
