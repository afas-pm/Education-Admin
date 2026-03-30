import React from 'react'
import { LayoutDashboard, BookOpen, Users, GraduationCap, CreditCard, Megaphone, HelpCircle, Settings, LogOut, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()
  
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
    { icon: <BookOpen size={20} />, label: 'Course Management', path: '/courses' },
    { icon: <Users size={20} />, label: 'Student Management', path: '/students' },
    { icon: <GraduationCap size={20} />, label: 'Instructor Management', path: '/instructors' },
    { icon: <CreditCard size={20} />, label: 'Payments & Transactions', path: '/payments' },
    { icon: <Megaphone size={20} />, label: 'Announcements', path: '/announcements' },
    { icon: <HelpCircle size={20} />, label: 'Support Tickets', path: '/support' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-[#e5e7eb] flex flex-col z-50">
      <div className="px-6 py-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, #016CA3 0%, #C21074 100%)' }}>
          <GraduationCap size={18} />
        </div>
        <h1 className="text-xl font-bold text-[#1e293b] tracking-tight">EduAdmin</h1>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-[2px]">
        {menuItems.map((item) => {
          const active = isActive(item.path)
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-sm font-medium ${
                active 
                  ? 'bg-[#f0f9ff] text-[#0284c7] border-r-4 border-[#0284c7]' 
                  : 'text-[#64748b] hover:bg-gray-50 hover:text-gray-900 border-r-4 border-transparent'
              }`}
            >
              <div className={active ? 'text-[#0284c7]' : 'text-[#94a3b8]'}>
                {item.icon}
              </div>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-[#e5e7eb]">
        <div className="flex items-center gap-3 px-2 py-2 mb-2">
          <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 overflow-hidden shrink-0">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Admin" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1e293b] truncate leading-tight">Admin User</p>
            <p className="text-xs text-[#64748b] truncate">admin@eduplatform.com</p>
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#64748b] hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer text-sm font-medium">
            <User size={18} className="text-[#94a3b8]" />
            <span>Profile</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#64748b] hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer text-sm font-medium">
            <LogOut size={18} className="text-[#94a3b8]" />
            <span>Sign out</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
