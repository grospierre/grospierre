import type { ConfigModule } from '../types'

export const CONFIG_MODULES: ConfigModule[] = [
  { id: 'restaurant', label: 'Restaurant', description: 'Service à table classique', icon: 'utensils' },
  { id: 'cafe', label: 'Café', description: 'Service au comptoir et en salle', icon: 'coffee' },
  { id: 'bar', label: 'Bar', description: 'Boissons et service au comptoir', icon: 'martini' },
  { id: 'brasserie', label: 'Brasserie', description: 'Service continu, forte affluence', icon: 'beer' },
  { id: 'terrasse', label: 'Terrasse', description: 'Un espace extérieur pour vos clients', icon: 'sun' },
  { id: 'salle_privee', label: 'Salle privée', description: 'Un espace réservable pour des groupes', icon: 'door' },
  { id: 'espace_evenementiel', label: 'Espace événementiel', description: 'Vous accueillez des événements', icon: 'sparkles' },
  { id: 'comptoir', label: 'Comptoir', description: 'Vente à emporter ou service rapide', icon: 'store' },
  { id: 'reservations', label: 'Réservations', description: 'Vos clients réservent une table', icon: 'calendar' },
  { id: 'plusieurs_salles', label: 'Plusieurs salles', description: 'Votre restaurant a plusieurs espaces', icon: 'layout' },
  { id: 'plusieurs_sites', label: 'Plusieurs sites', description: 'Vous gérez plusieurs établissements', icon: 'map' },
  { id: 'pos', label: 'POS', description: 'Vous utilisez une caisse connectée', icon: 'monitor' },
  { id: 'tpe', label: 'TPE', description: 'Vous encaissez avec un terminal', icon: 'card' },
  { id: 'tips', label: 'Tips', description: 'Vous proposez le pourboire à table', icon: 'heart' },
  { id: 'qr_codes', label: 'QR codes', description: 'Vos tables ont un QR code sunday', icon: 'qrcode' },
  { id: 'wifi', label: 'WiFi', description: 'Vous proposez le WiFi à vos clients', icon: 'wifi' },
  { id: 'climatisation', label: 'Climatisation', description: 'Votre salle est climatisée', icon: 'wind' },
]
