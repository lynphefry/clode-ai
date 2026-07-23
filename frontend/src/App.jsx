import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import ProtectedRoute from './components/ProtectedRoute'

import Landing from './pages/Landing'
import About from './pages/About'
import Services from './pages/Services'
import Pricing from './pages/Pricing'
import Login from './pages/Login'
import Register from './pages/Register'

import DashboardLayout from './pages/DashboardLayout'
import Dashboard from './pages/Dashboard'
import CreateEvent from './pages/CreateEvent'
import Calendar from './pages/Calendar'
import BudgetPage from './pages/BudgetPage'
import VendorMarketplace from './pages/VendorMarketplace'
import GuestManagement from './pages/GuestManagement'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="create-event" element={<CreateEvent />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="budget" element={<BudgetPage />} />
            <Route path="vendors" element={<VendorMarketplace />} />
            <Route path="guests" element={<GuestManagement />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </div>
      <Footer />
      <Chatbot />
    </div>
  )
}
