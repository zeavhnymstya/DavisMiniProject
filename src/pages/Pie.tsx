import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { categoryDistribution } from '../data/screenData';

export default function PieChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsPieChart>
        <defs>
          <radialGradient id="pieBlue" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </radialGradient>
          <radialGradient id="pieRed" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#e11d48" />
          </radialGradient>
          <radialGradient id="pieGreen" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </radialGradient>
        </defs>
        <Pie
          data={categoryDistribution}
          cx="50%"
          cy="50%"
          innerRadius={65}
          outerRadius={90}
          paddingAngle={6}
          dataKey="value"
          nameKey="category"
          stroke="none"
          cornerRadius={6}
          animationDuration={1500}
        >
          {categoryDistribution.map((entry, index) => {
            const fillGradient = entry.category === 'Sosial Media' ? 'url(#pieBlue)' :
                                 entry.category === 'Hiburan' ? 'url(#pieRed)' :
                                 'url(#pieGreen)';
            return <Cell key={`cell-${index}`} fill={fillGradient} style={{ filter: `drop-shadow(0px 4px 6px rgba(0,0,0,0.1))` }} />
          })}
        </Pie>
        <Tooltip 
          contentStyle={{ backgroundColor: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
          itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
        />
        <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#475569', fontSize: '14px', fontWeight: '600', paddingTop: '10px' }} />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
}
