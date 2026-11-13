import type { Answers } from './types'
import { Field, TextInput, IconGrid, Stepper, FileDrop, Toggle, PillSelect, WizardBigLogo } from './ui'
import { FloorPlan } from './FloorPlan'

export interface StepDef {
  id: string
  section: string
  render: (a: Answers, set: (patch: Partial<Answers>) => void) => React.ReactNode
}

const ESTABLISHMENT_OPTIONS = [
  { id: 'restaurant', label: 'Restaurant', icon: '🍴' },
  { id: 'cafe', label: 'Café', icon: '☕' },
  { id: 'bar', label: 'Bar', icon: '🍸' },
  { id: 'brasserie', label: 'Brasserie', icon: '🍺' },
  { id: 'fastfood', label: 'Fast food', icon: '🍔' },
  { id: 'foodcourt', label: 'Food court', icon: '🍽️' },
  { id: 'hotel', label: 'Hotel restaurant', icon: '🏨' },
  { id: 'other', label: 'Other', icon: '⋯' },
]

const SPACE_OPTIONS = [
  { id: 'indoor', label: 'Indoor dining room', icon: '🪟' },
  { id: 'terrace', label: 'Terrace', icon: '☀️' },
  { id: 'bar', label: 'Bar', icon: '🍸' },
  { id: 'counter', label: 'Counter', icon: '🧾' },
  { id: 'private', label: 'Private room', icon: '🚪' },
  { id: 'event', label: 'Event space', icon: '✨' },
  { id: 'rooftop', label: 'Rooftop', icon: '🏙️' },
  { id: 'garden', label: 'Garden', icon: '🌿' },
  { id: 'other', label: 'Other', icon: '⋯' },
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

const ACCENT_COLORS = [
  '#FF17E9', '#2D3482', '#2E5158', '#5A5D38', '#72430B', '#000000',
  '#6F0C23', '#F0B680', '#F3DF76', '#2E5158', '#7193E9', '#400F66',
]

function toggleInList(list: string[], id: string) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

export const STEPS: StepDef[] = [
  {
    id: 'welcome',
    section: 'Your restaurant',
    render: () => (
      <div className="text-center">
        <WizardBigLogo />
        <p className="mt-8 text-xs uppercase tracking-wide text-stone">Welcome to sunday</p>
        <h1 className="mt-2 text-3xl">Let's get La Table du Canal set up on sunday</h1>
        <p className="mx-auto mt-3 max-w-md text-stone">
          A few short screens to build your restaurant and gather your legal information, documents, and Tips
          setup.
        </p>
        <p className="mt-2 text-sm">About 10 minutes.</p>
      </div>
    ),
  },
  {
    id: 'establishment',
    section: 'Your restaurant',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Your establishment</p>
        <h1 className="mb-6 text-3xl">What type of establishment do you have?</h1>
        <IconGrid
          options={ESTABLISHMENT_OPTIONS}
          selected={a.establishmentType ? [a.establishmentType] : []}
          multi={false}
          onToggle={(id) => set({ establishmentType: id })}
        />
      </>
    ),
  },
  {
    id: 'spaces',
    section: 'Your restaurant',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Your spaces</p>
        <h1 className="text-3xl">What spaces do you have?</h1>
        <p className="mb-6 mt-2 text-stone">Select everything that applies. They'll appear on your restaurant's floor plan.</p>
        <IconGrid options={SPACE_OPTIONS} selected={a.spaces} multi onToggle={(id) => set({ spaces: toggleInList(a.spaces, id) })} />
      </>
    ),
  },
  {
    id: 'floorplan',
    section: 'Your restaurant',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Your floor plan</p>
        <h1 className="text-3xl">Let's build your restaurant</h1>
        <p className="mb-6 mt-2 text-stone">Add tables — they appear on the plan in real time.</p>
        <FloorPlan spaces={a.spaces} indoorTables={a.indoorTables ?? 0} />
        <div className="mt-4 space-y-3">
          <Stepper
            label="Indoor tables"
            hint="Indoor dining room — 15 maximum"
            value={a.indoorTables ?? 0}
            max={15}
            onChange={(v) => set({ indoorTables: v })}
          />
          {a.spaces.includes('terrace') && (
            <Stepper
              label="Terrace tables"
              hint="Terrace — 10 maximum"
              value={a.terraceTables ?? 0}
              max={10}
              onChange={(v) => set({ terraceTables: v })}
            />
          )}
        </div>
      </>
    ),
  },
  {
    id: 'team',
    section: 'Your restaurant',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Your team</p>
        <h1 className="text-3xl">One last number</h1>
        <p className="mb-6 mt-2 text-stone">This helps us prepare your setup.</p>
        <Stepper label="Servers" hint="Number of people on the floor" value={a.servers ?? 0} onChange={(v) => set({ servers: v })} />
      </>
    ),
  },
  {
    id: 'pos',
    section: 'Setup',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Your POS</p>
        <h1 className="text-3xl">Connect your POS system</h1>
        <p className="mb-6 mt-2 text-stone">Let's connect your point-of-sale software to sunday.</p>
        <div className="mb-5 flex items-center justify-between rounded-xl border border-mist px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-stone">SIREN</p>
            <p className="text-sm">904 221 337</p>
            <p className="text-xs text-stone">Provided in the Legal information step</p>
          </div>
          <button type="button" className="text-sm underline">Edit</button>
        </div>
        <div className="space-y-4">
          <Field label="Which POS software do you use?">
            <TextInput
              placeholder="Search for a POS software"
              value={a.posSoftware ?? ''}
              onChange={(e) => set({ posSoftware: e.target.value })}
            />
          </Field>
          <Field label="Admin backoffice email" required>
            <TextInput
              placeholder="admin@restaurant.com"
              value={a.posEmail ?? ''}
              onChange={(e) => set({ posEmail: e.target.value })}
            />
          </Field>
          <Field label="Admin backoffice password" required hint="This information is only used to establish the connection and stays strictly confidential.">
            <TextInput
              type="password"
              value={a.posPassword ?? ''}
              onChange={(e) => set({ posPassword: e.target.value })}
            />
          </Field>
          <Field label="Partner integration code" hint="This information is only used to establish the connection and stays strictly confidential.">
            <TextInput
              placeholder="E.g. SUN-2K9X7A"
              value={a.partnerCode ?? ''}
              onChange={(e) => set({ partnerCode: e.target.value })}
            />
          </Field>
          <Field label="Contact email">
            <TextInput
              value={a.contactEmail ?? 'julien.roques@latableducanal-demo.fr'}
              onChange={(e) => set({ contactEmail: e.target.value })}
            />
          </Field>
          <Field label="Phone number">
            <TextInput
              placeholder="+33 6 00 00 00 00"
              value={a.contactPhone ?? ''}
              onChange={(e) => set({ contactPhone: e.target.value })}
            />
          </Field>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-mist px-4 py-3 text-sm">
          Need help finding your partner code?
          <button type="button" className="font-medium underline">Ask a question</button>
        </div>
      </>
    ),
  },
  {
    id: 'tablenumbers',
    section: 'Setup',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Table numbers</p>
        <h1 className="text-3xl">Which table numbers need to be equipped?</h1>
        <p className="mb-6 mt-2 text-stone">List the table numbers — this lets us generate one QR code per table automatically.</p>
        <TextInput
          placeholder="1 to 10, 11, 12, 14 to 20..."
          value={a.tableNumbers ?? ''}
          onChange={(e) => set({ tableNumbers: e.target.value })}
        />
      </>
    ),
  },
  {
    id: 'charter',
    section: 'Setup',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Graphic charter</p>
        <h1 className="text-3xl">Your graphic charter</h1>
        <p className="mb-6 mt-2 text-stone">This lets us put together a first draft of your QR code design. Fully optional.</p>
        <div className="space-y-5">
          <Field label="Logo" required>
            <FileDrop value={a.logo} onUpload={(name) => set({ logo: name })} />
          </Field>
          <Field label="Alternate logo" hint="Optional — for example a light or monochrome version.">
            <FileDrop value={a.alternateLogo} onUpload={(name) => set({ alternateLogo: name })} />
          </Field>
          <Field label="Color code" hint="Optional.">
            <TextInput placeholder="#XXXXXX" value={a.colorCode ?? ''} onChange={(e) => set({ colorCode: e.target.value })} />
          </Field>
          <Field label="Font name" hint="Optional.">
            <TextInput
              placeholder="E.g. Futura, Garamond..."
              value={a.fontName ?? ''}
              onChange={(e) => set({ fontName: e.target.value })}
            />
          </Field>
        </div>
        <button type="button" className="mt-4 text-sm underline">Skip this step</button>
      </>
    ),
  },
  {
    id: 'qr',
    section: 'Setup',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">QR code support</p>
        <h1 className="text-3xl">What type of QR code stand would you like on your tables?</h1>
        <div className="mt-6">
          <IconGrid
            columns={2}
            options={QR_STANDS}
            selected={a.standType ? [a.standType] : []}
            multi={false}
            onToggle={(id) => set({ standType: id })}
          />
        </div>
        <div className="mt-5 flex items-center justify-between rounded-xl border border-mist px-4 py-3">
          <span className="text-sm">Would you like an English back side?</span>
          <Toggle checked={!!a.englishBackSide} onChange={(v) => set({ englishBackSide: v })} label="English back side" />
        </div>
        <div className="mt-4 space-y-4">
          <Field label="Wifi network name" required>
            <TextInput placeholder="Network name" value={a.wifiName ?? ''} onChange={(e) => set({ wifiName: e.target.value })} />
          </Field>
          <Field label="Wifi password" required>
            <TextInput value={a.wifiPassword ?? ''} onChange={(e) => set({ wifiPassword: e.target.value })} />
          </Field>
        </div>
      </>
    ),
  },
  {
    id: 'payment',
    section: 'Setup',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Payment methods</p>
        <h1 className="text-3xl">Which payment methods do you accept?</h1>
        <p className="mb-6 mt-2 text-stone">You can select several.</p>
        <IconGrid
          options={PAYMENT_METHODS}
          selected={a.paymentMethods}
          multi
          onToggle={(id) => set({ paymentMethods: toggleInList(a.paymentMethods, id) })}
        />
      </>
    ),
  },
  {
    id: 'terminal',
    section: 'Setup',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Card terminal information</p>
        <h1 className="text-3xl">Card terminal information</h1>
        <p className="mb-6 mt-2 text-stone">You'll find this information in the Nepting app for your card terminal.</p>
        <div className="space-y-4">
          <Field label="Merchant ID" required>
            <TextInput placeholder="17 digits" value={a.merchantId ?? ''} onChange={(e) => set({ merchantId: e.target.value })} />
          </Field>
          <Field label="Production server" required>
            <TextInput placeholder="PROD XXX" value={a.productionServer ?? ''} onChange={(e) => set({ productionServer: e.target.value })} />
          </Field>
        </div>
        <button type="button" className="mt-4 text-sm underline">Need help?</button>
      </>
    ),
  },
  {
    id: 'legal',
    section: 'Legal information',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Legal information</p>
        <h1 className="text-3xl">Tell us about your company</h1>
        <p className="mb-6 mt-2 text-stone">Required to activate your payment account.</p>
        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-mist px-3 py-1 text-xs uppercase tracking-wide text-stone">
          <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden="true" />
          Verified for payment
        </span>
        <div className="space-y-4">
          <Field label="Company name">
            <TextInput value={a.companyName ?? 'SARL LA TABLE DU CANAL'} onChange={(e) => set({ companyName: e.target.value })} />
          </Field>
          <Field label="SIREN">
            <TextInput value={a.siren ?? '904 221 337'} onChange={(e) => set({ siren: e.target.value })} />
          </Field>
          <Field label="Legal structure">
            <PillSelect options={LEGAL_STRUCTURES} selected={a.legalStructure ?? 'sarl'} onSelect={(id) => set({ legalStructure: id })} />
          </Field>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-mist px-4 py-3 text-sm">
          Need help with this step?
          <button type="button" className="font-medium underline">Ask a question</button>
        </div>
      </>
    ),
  },
  {
    id: 'legalrep',
    section: 'Legal information',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Legal representative</p>
        <h1 className="mb-6 text-3xl">Who legally represents the company?</h1>
        <div className="grid grid-cols-2 gap-4">
          <Field label="First name">
            <TextInput value={a.repFirstName ?? ''} onChange={(e) => set({ repFirstName: e.target.value })} />
          </Field>
          <Field label="Last name">
            <TextInput value={a.repLastName ?? ''} onChange={(e) => set({ repLastName: e.target.value })} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Date of birth">
            <TextInput type="date" value={a.repDob ?? ''} onChange={(e) => set({ repDob: e.target.value })} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Nationality">
            <TextInput placeholder="French" value={a.repNationality ?? ''} onChange={(e) => set({ repNationality: e.target.value })} />
          </Field>
        </div>
      </>
    ),
  },
  {
    id: 'iddoc',
    section: 'Legal information',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">ID document</p>
        <h1 className="text-3xl">Upload the legal representative's ID document</h1>
        <p className="mb-6 mt-2 text-stone">ID card or passport, currently valid.</p>
        <FileDrop
          badge="Locker (demo)"
          value={a.idDocument}
          onUpload={(name) => set({ idDocument: name })}
          footer="PDF, JPG, or PNG — fictional file, demo only"
        />
        <button type="button" className="mt-4 flex w-full items-center justify-between rounded-xl border border-mist px-4 py-3 text-sm">
          Need help with this step? <span className="font-medium underline">Ask a question</span>
        </button>
      </>
    ),
  },
  {
    id: 'kbis',
    section: 'Legal information',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">KBIS</p>
        <h1 className="text-3xl">Upload your KBIS extract</h1>
        <p className="mb-6 mt-2 text-stone">Less than 3 months old.</p>
        <FileDrop
          badge="Locker (demo)"
          value={a.kbis}
          onUpload={(name) => set({ kbis: name })}
          footer="PDF, JPG, or PNG — fictional file, demo only"
        />
      </>
    ),
  },
  {
    id: 'rib',
    section: 'Legal information',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Bank details</p>
        <h1 className="text-3xl">Upload your business bank details (RIB)</h1>
        <p className="mb-6 mt-2 text-stone">Used for your sunday payouts.</p>
        <FileDrop
          badge="Locker (demo)"
          value={a.rib}
          onUpload={(name) => set({ rib: name })}
          footer="PDF, JPG, or PNG — fictional file, demo only"
        />
      </>
    ),
  },
  {
    id: 'tips',
    section: 'Configuration',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Tips setup</p>
        <h1 className="mb-6 text-3xl">Who manages tips?</h1>
        <div className="space-y-5">
          <Field label="Tips manager">
            <TextInput value={a.tipsResponsible ?? ''} onChange={(e) => set({ tipsResponsible: e.target.value })} placeholder="Camille Bertrand" />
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
          <Field label="Teams">
            <div className="space-y-2">
              {a.tipsTeam.map((member) => (
                <div key={member} className="rounded-xl border border-mist px-3 py-2 text-sm">{member}</div>
              ))}
              <button
                type="button"
                onClick={() => set({ tipsTeam: [...a.tipsTeam, `Team member ${a.tipsTeam.length + 1}`] })}
                className="text-sm underline"
              >
                Add
              </button>
            </div>
          </Field>
        </div>
      </>
    ),
  },
  {
    id: 'menu',
    section: 'Configuration',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Your menu</p>
        <h1 className="text-3xl">Let's import your menu</h1>
        <p className="mb-6 mt-2 text-stone">Used on your payment page and your QR codes. Optional.</p>
        <FileDrop value={a.menuFile} onUpload={(name) => set({ menuFile: name })} hint="or drag and drop your menu (PDF)" />
        <button type="button" className="mt-4 text-sm underline">Skip this step</button>
      </>
    ),
  },
  {
    id: 'visual',
    section: 'Configuration',
    render: (a, set) => (
      <>
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Visual identity</p>
        <h1 className="text-3xl">Customize your space</h1>
        <p className="mb-6 mt-2 text-stone">Logo, photos, and style. You can skip this step.</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <Field label="Logo">
              <FileDrop value={a.visualLogo} onUpload={(name) => set({ visualLogo: name })} label="Click to upload your logo" hint="" />
            </Field>
            <Field label="Restaurant photos">
              <button
                type="button"
                onClick={() => set({ visualPhotos: (a.visualPhotos ?? 0) + 1 })}
                className="flex w-full items-center justify-center rounded-2xl border border-dashed border-stone bg-mist/40 p-6 text-sm hover:border-ink"
              >
                {a.visualPhotos ? `${a.visualPhotos} photo(s) added` : 'Add photos'}
              </button>
            </Field>
            <Field label="Accent color">
              <div className="flex flex-wrap gap-2">
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Pick ${c}`}
                    aria-pressed={a.accentColor === c}
                    onClick={() => set({ accentColor: c })}
                    className={`h-8 w-8 rounded-full border-2 ${a.accentColor === c ? 'border-ink' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </Field>
            <Field label="Menu font">
              <div className="grid grid-cols-3 gap-2">
                {(['modern', 'classic', 'handwritten'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={a.menuFont === f}
                    onClick={() => set({ menuFont: f })}
                    className={`rounded-xl border p-3 text-center ${a.menuFont === f ? 'border-magenta' : 'border-mist'}`}
                  >
                    <p className="text-sm">Menu</p>
                    <p className="text-xs capitalize text-stone">{f}</p>
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Display mode">
              <div className="grid grid-cols-2 gap-2">
                {(['light', 'dark'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={a.displayMode === m}
                    onClick={() => set({ displayMode: m })}
                    className={`rounded-xl border p-2 text-sm capitalize ${a.displayMode === m ? 'border-magenta' : 'border-mist'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </Field>
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-wide text-stone">Preview of your payment page</p>
            <div className={`rounded-2xl border border-mist p-5 ${a.displayMode === 'dark' ? 'bg-ink text-paper' : ''}`}>
              <p className="text-xs uppercase tracking-wide opacity-60">Preview</p>
              <p className="mt-3 text-lg">Today's menu</p>
              <p className="text-sm opacity-70">La Table du Canal</p>
              <div className="mt-3 h-1.5 rounded-full bg-mist">
                <div className="h-full w-2/3 rounded-full" style={{ backgroundColor: a.accentColor }} />
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-xl py-2.5 text-sm text-white"
                style={{ backgroundColor: a.accentColor }}
              >
                Pay €42.50
              </button>
              <p className="mt-2 text-center text-xs underline opacity-70">View receipt</p>
            </div>
          </div>
        </div>
      </>
    ),
  },
]
