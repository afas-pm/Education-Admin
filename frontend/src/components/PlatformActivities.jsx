import React from 'react'
import { Users, BookOpen, CheckCircle, MessageSquare } from 'lucide-react'

const activities = [
  { 
    id: 1, 
    type: 'enrollment', 
    text: '15 new students enrolled in NEET Preparation Course', 
    time: '2 hours ago', 
    icon: <Users size={16} className="text-[#0284c7]" />,
    color: 'bg-[rgba(2,132,199,0.08)]'
  },
  { 
    id: 2, 
    type: 'upload', 
    text: 'Dr. Kumar uploaded 3 new video lessons for Physics', 
    time: '4 hours ago', 
    icon: <BookOpen size={16} className="text-[#db2777]" />,
    color: 'bg-[rgba(219,39,119,0.08)]'
  },
  { 
    id: 3, 
    type: 'test', 
    text: 'Weekly Math test completed by 156 students', 
    time: '6 hours ago', 
    icon: <CheckCircle size={16} className="text-[#10b981]" />,
    color: 'bg-[rgba(16,185,129,0.08)]'
  },
  { 
    id: 4, 
    type: 'support', 
    text: '12 support tickets resolved today', 
    time: '8 hours ago', 
    icon: <MessageSquare size={16} className="text-[#f59e0b]" />,
    color: 'bg-[rgba(245,158,11,0.08)]'
  },
]

const PlatformActivities = () => {
  return (
    <div className="bg-white rounded-[14px] shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-[#eef0f3] p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-[#1e293b] mb-6">Recent Platform Activities</h3>
      <div className="space-y-[22px] flex-1">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-[14px] items-start">
            <div className={`w-[26px] h-[26px] rounded-[6px] shrink-0 flex items-center justify-center ${activity.color} mt-0.5`}>
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-[#1e293b] leading-snug">{activity.text}</p>
              <p className="text-[12px] text-[#64748b] mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PlatformActivities
