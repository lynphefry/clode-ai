import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="max-w-7xl mx-auto flex">
      <Sidebar />
      <main className="flex-1 px-6 py-8 min-w-0">
        <Outlet />
      </main>
    </div>
  )
}
