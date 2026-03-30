import React from 'react'

const CardBand = ({ label, value, change, isPositive, icon, color }) => {
  return (
    <div className="bg-white rounded-[14px] shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-[#eef0f3] p-5 flex flex-col justify-between h-[130px]">
      <div className="flex justify-between items-start">
        <p className="text-[13px] font-medium text-[#64748b]">{label}</p>
        <div className={`w-[42px] h-[42px] rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
      <div>
        <h3 className="text-[28px] font-bold text-[#1e293b] leading-tight mb-1">{value}</h3>
        <p className={`text-[13px] font-medium ${isPositive ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
          {change} <span className="text-[#94a3b8] font-normal ml-0.5 whitespace-nowrap">from last month</span>
        </p>
      </div>
    </div>
  )
}

export default CardBand
