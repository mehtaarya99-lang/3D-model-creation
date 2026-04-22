import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import BrokerDashboard from './pages/BrokerDashboard'
import ClientIntake from './pages/ClientIntake'
import Recommendations from './pages/Recommendations'
import PropertyDetail from './pages/PropertyDetail'
import GovernmentPortal from './pages/GovernmentPortal'
import CitizenPortal from './pages/CitizenPortal'
import BuilderDashboard from './pages/BuilderDashboard'
import BrokerFirmDashboard from './pages/BrokerFirmDashboard'
import FloorPlan3D from './pages/FloorPlan3D'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/broker" element={<BrokerDashboard />} />
        <Route path="/broker/intake" element={<ClientIntake />} />
        <Route path="/broker/recommendations" element={<Recommendations />} />
        <Route path="/broker/property" element={<PropertyDetail />} />
        <Route path="/government" element={<GovernmentPortal />} />
        <Route path="/citizen" element={<CitizenPortal />} />
        <Route path="/builder" element={<BuilderDashboard />} />
        <Route path="/builder/3d-model" element={<FloorPlan3D />} />
        <Route path="/broker-firm" element={<BrokerFirmDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
