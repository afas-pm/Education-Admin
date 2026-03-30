import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const data = [
  { name: 'Classes 9-12', value: 30, color: '#017CBA' }, // Pink
  { name: 'Classes 4-8', value: 35, color: '#DB0082' }, // Blue
  { name: 'UPSC/Govt', value: 20, color: '#10b981' }, // Orange
  { name: 'College', value: 15, color: '#f59e0b' }, // Green
]

const CourseDistribution = () => {
  return (
    <div className="bg-white rounded-[14px] shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-[#eef0f3] p-6 h-full flex flex-col items-center">
      <h3 className="text-lg font-bold text-[#1e293b] w-full text-left mb-4">Course Distribution</h3>
      
      <div className="h-[240px] w-[240px] flex items-center justify-center relative mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={65}
              outerRadius={95}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
              cornerRadius={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-8 mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-sm bg-[#017CBA]"></div>
          <span className="text-[13px] font-medium text-[#017CBA]">Classes 4-8</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-sm bg-[#DB0082]"></div>
          <span className="text-[13px] font-medium text-[#DB0082]">Classes 9-12</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-sm bg-[#10b981]"></div>
          <span className="text-[13px] font-medium text-[#10b981]">College</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-sm bg-[#f59e0b]"></div>
          <span className="text-[13px] font-medium text-[#f59e0b]">UPSC/Govt</span>
        </div>
      </div>
    </div>
  )
}

export default CourseDistribution
