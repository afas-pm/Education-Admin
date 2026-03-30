import React from 'react'
import { Search, Bell, Users, BookOpen, GraduationCap, DollarSign } from 'lucide-react'
import CardBand from './CardBand'
import EnrollmentTrends from './EnrollmentTrends'
import CourseDistribution from './CourseDistribution'
import ContentUpload from './ContentUpload'
import PlatformActivities from './PlatformActivities'

const Dashboard = () => {
  const stats = [
    { 
      label: 'Total Students', 
      value: '12,456', 
      change: '+12.5%', 
      isPositive: true, 
      icon: <Users size={20} className="text-[#0284c7]" />,
      color: 'bg-[#f0f9ff]'
    },
    { 
      label: 'Active Courses', 
      value: '89', 
      change: '+8.3%', 
      isPositive: true, 
      icon: <BookOpen size={20} className="text-[#db2777]" />,
      color: 'bg-[#fdf2f8]'
    },
    { 
      label: 'Active Instructors', 
      value: '156', 
      change: '+15.7%', 
      isPositive: true, 
      icon: <GraduationCap size={20} className="text-[#10b981]" />,
      color: 'bg-[#ecfdf5]'
    },
    { 
      label: 'Monthly Revenue', 
      value: '₹284,750', 
      change: '+22.1%', 
      isPositive: true, 
      icon: <DollarSign size={20} className="text-[#f59e0b]" />,
      color: 'bg-[#fffbeb]'
    },
  ]

  return (
    <div className="min-h-screen relative pb-12">
      {/* Truly Fixed Header */}
      <div className="fixed top-0 left-0 lg:left-64 right-0 z-40 bg-white border-b border-[#e2e8f0] px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <h1 className="text-[26px] font-bold text-[#1e293b] leading-tight mb-1">Dashboard</h1>
          <p className="text-[14px] text-[#64748b]">Welcome back! Here's what's happening with your platform.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" size={16} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-9 pr-4 py-2 bg-white border border-[#e2e8f0] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#cbd5e1] focus:border-[#cbd5e1] text-sm font-medium text-[#64748b] w-[280px] hover:border-[#cbd5e1] transition-all shadow-sm"
            />
          </div>
          <button className="relative w-[38px] h-[38px] rounded-full transition-all flex items-center justify-center bg-white border border-[#e2e8f0] hover:bg-gray-50 text-[#64748b] shadow-sm">
            <Bell size={18} />
            <span className="absolute top-[8px] right-[8px] w-2 h-2 bg-[#ef4444] rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      <div className="px-8 pt-[124px] max-w-[1400px] mx-auto space-y-6">
        {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <CardBand key={index} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EnrollmentTrends />
        </div>
        <div>
          <CourseDistribution />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <ContentUpload />
        </div>
        <div>
          <PlatformActivities />
        </div>
      </div>
      </div>
    </div>
  )
}

export default Dashboard
