import React from 'react';
import { AreaChart as RechartsAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dailyScreenTime } from '../data/screenData';

export default function LineChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsAreaChart data={dailyScreenTime}>
        <defs>
          <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
        <XAxis dataKey="day" stroke="#64748b" axisLine={false} tickLine={false} tickMargin={10} />
        <YAxis stroke="#64748b" axisLine={false} tickLine={false} tickMargin={10} />
        <Tooltip 
          contentStyle={{ backgroundColor: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
          itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
        />
        <Area 
          type="monotone" 
          dataKey="hours" 
          stroke="#3b82f6" 
          strokeWidth={4} 
          fillOpacity={1} 
          fill="url(#colorHours)" 
          activeDot={{ r: 8, strokeWidth: 0, fill: '#3b82f6' }}
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  );
}
