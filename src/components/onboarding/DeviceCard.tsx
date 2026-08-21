import type { TPEDevice } from '../../types'
import { TaskTimeline } from './TaskTimeline'

const STATUS_LABEL: Record<TPEDevice['status'], string> = {
  commande: 'Commandé',
  en_preparation: 'En préparation',
  expedie: 'Expédié',
  livre: 'Livré',
  a_configurer: 'À configurer',
  test_requis: 'Test requis',
  pret: 'Prêt',
}

export function DeviceCard({ device }: { device: TPEDevice }) {
  return (
    <div className="rounded-2xl border border-mist p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{device.name}</p>
          <p className="text-xs text-stone">{device.model}</p>
        </div>
        <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium">{STATUS_LABEL[device.status]}</span>
      </div>
      <p className="mt-3 text-xs text-stone">Numéro de série : {device.serialMasked}</p>
      <div className="mt-4">
        <TaskTimeline current={device.status} />
      </div>
      <p className="mt-4 text-sm">
        Prochaine action : <span className="font-medium">{device.nextAction}</span>
      </p>
    </div>
  )
}
