import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react'
import type {
  ModuleId,
  OnboardingTask,
  RestaurantDocument,
  DocumentStatus,
  AppNotification,
  TaskCategory,
  OnboardingStepId,
  POSConnection,
  TPEDevice,
  TPEStatus,
} from '../types'
import { INITIAL_TASKS, DOCUMENTS, NOTIFICATIONS, TPE_DEVICES } from '../data/restaurant'
import { IMPORTED_MENU, type MenuCategory } from '../data/menu'

const STORAGE_KEY = 'sunday_launch_state_v1'

export type SaveState = 'idle' | 'saving' | 'saved' | 'unsaved' | 'offline'

export interface BrandConfig {
  logoDataUrl: string | null
  primaryColor: string
  secondaryColor: string
  buttonStyle: 'pill' | 'carre'
  coverPhotoAdded: boolean
  photosAdded: number
}

export interface TipsConfig {
  activated: boolean
  responsable: string
  repartition: 'egale' | 'par_service' | 'individuelle'
  team: string[]
}

export interface POSConfigState {
  connection: POSConnection
  instructionsSeen: boolean
}

interface OnboardingState {
  selectedModules: ModuleId[]
  tasks: OnboardingTask[]
  documents: RestaurantDocument[]
  notifications: AppNotification[]
  menu: MenuCategory[]
  menuImported: boolean
  brand: BrandConfig
  tips: TipsConfig
  pos: POSConfigState
  tpeDevices: TPEDevice[]
  tpeTestDone: boolean
  adminFieldsConfirmed: Record<string, boolean>
  lastSavedAt: string | null
}

type Action =
  | { type: 'TOGGLE_MODULE'; id: ModuleId }
  | { type: 'SET_TASK_STATUS'; id: string; status: OnboardingTask['status'] }
  | { type: 'ADD_TASK'; task: OnboardingTask }
  | { type: 'SET_DOCUMENT_STATUS'; id: string; status: DocumentStatus }
  | { type: 'MARK_NOTIFICATION_READ'; id: string }
  | { type: 'MARK_ALL_NOTIFICATIONS_READ' }
  | { type: 'IMPORT_MENU' }
  | { type: 'UPDATE_MENU'; menu: MenuCategory[] }
  | { type: 'UPDATE_BRAND'; patch: Partial<BrandConfig> }
  | { type: 'UPDATE_TIPS'; patch: Partial<TipsConfig> }
  | { type: 'UPDATE_POS'; patch: Partial<POSConfigState> }
  | { type: 'SET_TPE_DEVICE_STATUS'; id: string; status: TPEStatus }
  | { type: 'SET_TPE_TEST_DONE'; done: boolean }
  | { type: 'CONFIRM_FIELD'; field: string }
  | { type: 'HYDRATE'; state: OnboardingState }
  | { type: 'MARK_SAVED'; at: string }

const initialState: OnboardingState = {
  selectedModules: ['terrasse', 'pos', 'tpe', 'tips'],
  tasks: INITIAL_TASKS,
  documents: DOCUMENTS,
  notifications: NOTIFICATIONS,
  menu: [],
  menuImported: false,
  brand: {
    logoDataUrl: null,
    primaryColor: '#FF17E9',
    secondaryColor: '#000000',
    buttonStyle: 'pill',
    coverPhotoAdded: false,
    photosAdded: 0,
  },
  tips: {
    activated: false,
    responsable: 'Camille Bertrand',
    repartition: 'egale',
    team: ['Camille Bertrand', 'Nadia Diop', 'Yanis Cherif'],
  },
  pos: {
    connection: { provider: "L'Addition", status: 'non_connecte' },
    instructionsSeen: false,
  },
  tpeDevices: TPE_DEVICES,
  tpeTestDone: false,
  adminFieldsConfirmed: {},
  lastSavedAt: null,
}

function reducer(state: OnboardingState, action: Action): OnboardingState {
  switch (action.type) {
    case 'TOGGLE_MODULE': {
      const has = state.selectedModules.includes(action.id)
      return {
        ...state,
        selectedModules: has
          ? state.selectedModules.filter((m) => m !== action.id)
          : [...state.selectedModules, action.id],
      }
    }
    case 'SET_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, status: action.status } : t)),
      }
    case 'ADD_TASK':
      if (state.tasks.some((t) => t.id === action.task.id)) return state
      return { ...state, tasks: [...state.tasks, action.task] }
    case 'SET_DOCUMENT_STATUS':
      return {
        ...state,
        documents: state.documents.map((d) =>
          d.id === action.id
            ? { ...d, status: action.status, updatedAt: new Date().toISOString(), errorMessage: undefined }
            : d,
        ),
      }
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) => (n.id === action.id ? { ...n, read: true } : n)),
      }
    case 'MARK_ALL_NOTIFICATIONS_READ':
      return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) }
    case 'IMPORT_MENU':
      return { ...state, menu: IMPORTED_MENU, menuImported: true }
    case 'UPDATE_MENU':
      return { ...state, menu: action.menu }
    case 'UPDATE_BRAND':
      return { ...state, brand: { ...state.brand, ...action.patch } }
    case 'UPDATE_TIPS':
      return { ...state, tips: { ...state.tips, ...action.patch } }
    case 'UPDATE_POS':
      return { ...state, pos: { ...state.pos, ...action.patch } }
    case 'SET_TPE_DEVICE_STATUS':
      return {
        ...state,
        tpeDevices: state.tpeDevices.map((d) => (d.id === action.id ? { ...d, status: action.status } : d)),
      }
    case 'SET_TPE_TEST_DONE':
      return { ...state, tpeTestDone: action.done }
    case 'CONFIRM_FIELD':
      return { ...state, adminFieldsConfirmed: { ...state.adminFieldsConfirmed, [action.field]: true } }
    case 'HYDRATE':
      return { ...action.state }
    case 'MARK_SAVED':
      return { ...state, lastSavedAt: action.at }
    default:
      return state
  }
}

const CATEGORY_TO_STEP: Record<TaskCategory, OnboardingStepId> = {
  admin: 'admin',
  documents: 'admin',
  menu: 'form',
  identite: 'form',
  tpe: 'tpe',
  pos: 'configuration',
  tips: 'configuration',
  configuration: 'configuration',
}

const DONE_STATUSES = new Set(['termine', 'pret_a_lancer', 'live'])

export function computeStepProgress(tasks: OnboardingTask[]): Record<OnboardingStepId, number> {
  const groups: Record<OnboardingStepId, { done: number; total: number }> = {
    admin: { done: 0, total: 0 },
    form: { done: 0, total: 0 },
    tpe: { done: 0, total: 0 },
    configuration: { done: 0, total: 0 },
  }
  for (const task of tasks) {
    const step = CATEGORY_TO_STEP[task.category]
    groups[step].total += 1
    if (DONE_STATUSES.has(task.status)) groups[step].done += 1
  }
  const result = {} as Record<OnboardingStepId, number>
  for (const step of Object.keys(groups) as OnboardingStepId[]) {
    const { done, total } = groups[step]
    result[step] = total === 0 ? 0 : Math.round((done / total) * 100)
  }
  return result
}

export function computeGlobalProgress(tasks: OnboardingTask[]): number {
  if (tasks.length === 0) return 0
  const done = tasks.filter((t) => DONE_STATUSES.has(t.status)).length
  return Math.round((done / tasks.length) * 100)
}

interface OnboardingContextValue {
  state: OnboardingState
  dispatch: React.Dispatch<Action>
  saveState: SaveState
  stepProgress: Record<OnboardingStepId, number>
  globalProgress: number
  remainingActions: number
  unreadCount: number
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    if (typeof window === 'undefined') return init
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return init
      const parsed = JSON.parse(raw) as OnboardingState
      return { ...init, ...parsed }
    } catch {
      return init
    }
  })

  const saveStateRef = useRef<SaveState>('saved')
  const [saveState, setSaveStateRaw] = useReducer((_: SaveState, next: SaveState) => next, 'saved')
  const setSaveState = useCallback((next: SaveState) => {
    saveStateRef.current = next
    setSaveStateRaw(next)
  }, [])

  const previousState = useRef(state)
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (previousState.current === state) {
      return
    }
    previousState.current = state
    if (!navigator.onLine) {
      setSaveState('offline')
      return
    }
    setSaveState('unsaved')
    if (saveTimeout.current) clearTimeout(saveTimeout.current)
    saveTimeout.current = setTimeout(() => {
      setSaveState('saving')
      setTimeout(() => {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        } catch {
          // stockage indisponible : le prototype continue sans persister
        }
        const at = new Date().toISOString()
        dispatch({ type: 'MARK_SAVED', at })
        setSaveState('saved')
      }, 500)
    }, 400)
    return () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => {
    const goOffline = () => setSaveState('offline')
    const goOnline = () => setSaveState('saved')
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [setSaveState])

  const stepProgress = useMemo(() => computeStepProgress(state.tasks), [state.tasks])
  const globalProgress = useMemo(() => computeGlobalProgress(state.tasks), [state.tasks])
  const remainingActions = useMemo(
    () => state.tasks.filter((t) => !DONE_STATUSES.has(t.status) && t.owner === 'client').length,
    [state.tasks],
  )
  const unreadCount = useMemo(() => state.notifications.filter((n) => !n.read).length, [state.notifications])

  const value: OnboardingContextValue = {
    state,
    dispatch,
    saveState,
    stepProgress,
    globalProgress,
    remainingActions,
    unreadCount,
  }

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding doit être utilisé dans OnboardingProvider')
  return ctx
}
