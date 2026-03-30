import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Jan', revenue: 185000, enrollment: 325 },
  { name: 'Feb', revenue: 200000, enrollment: 385 },
  { name: 'Mar', revenue: 225000, enrollment: 410 },
  { name: 'Apr', revenue: 240000, enrollment: 460 },
  { name: 'May', revenue: 270000, enrollment: 525 },
  { name: 'Jun', revenue: 290000, enrollment: 590 },
]

// To match the dual axis look from design exactly with the same data scaling visual:
// Left axis: 0, 75000, 150000, 225000, 300000
// Right axis: 0, 150, 300, 450, 600

const EnrollmentTrends = () => {
  return (
    <div className="bg-white rounded-[14px] shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-[#eef0f3] p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[17px] font-bold text-[#1e293b]">Revenue & Enrollment Trends</h3>
      </div>
      <div className="flex-1 min-h-[300px] w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }} barGap={2} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={true} horizontal={true} />
            
            <XAxis 
              dataKey="name" 
              axisLine={{ stroke: '#cbd5e1' }} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 13, dy: 6 }} 
            />
            
            <YAxis 
              yAxisId="left"
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 13, dx: -6 }} 
              ticks={[0, 75000, 150000, 225000, 300000]}
              domain={[0, 300000]}
            />
            
            <YAxis 
              yAxisId="right"
              orientation="right"
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 13, dx: 6 }} 
              ticks={[0, 150, 300, 450, 600]}
              domain={[0, 600]}
            />
            
            <Tooltip 
              cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            
            <Bar yAxisId="left" dataKey="revenue" fill="#017CBA" radius={[0, 0, 0, 0]} />
            <Bar yAxisId="right" dataKey="enrollment" fill="#DB0082" radius={[0, 0, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default EnrollmentTrends
