import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { OnboardingProvider } from './store/onboardingStore'
import Home from './pages/onboarding/Home'
import ConfigureStep from './pages/onboarding/ConfigureStep'
import AdminStep from './pages/onboarding/AdminStep'
import MenuStep from './pages/onboarding/MenuStep'
import BrandStep from './pages/onboarding/BrandStep'
import TPEStep from './pages/onboarding/TPEStep'
import POSStep from './pages/onboarding/POSStep'
import TipsStep from './pages/onboarding/TipsStep'
import Ops from './pages/ops/Ops'

export default function App() {
  return (
    <BrowserRouter>
      <OnboardingProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<Home />} />
          <Route path="/onboarding/configure" element={<ConfigureStep />} />
          <Route path="/onboarding/admin" element={<AdminStep />} />
          <Route path="/onboarding/menu" element={<MenuStep />} />
          <Route path="/onboarding/brand" element={<BrandStep />} />
          <Route path="/onboarding/tpe" element={<TPEStep />} />
          <Route path="/onboarding/pos" element={<POSStep />} />
          <Route path="/onboarding/tips" element={<TipsStep />} />
          <Route path="/ops" element={<Ops />} />
          <Route path="/ops/accounts/:id" element={<Ops />} />
          <Route path="*" element={<Navigate to="/onboarding" replace />} />
        </Routes>
      </OnboardingProvider>
    </BrowserRouter>
  )
}
