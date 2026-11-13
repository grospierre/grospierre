import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Wizard from './pages/onboarding/Wizard'
import Ops from './pages/ops/Ops'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Wizard />} />
        <Route path="/ops" element={<Ops />} />
        <Route path="/ops/accounts/:id" element={<Ops />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
