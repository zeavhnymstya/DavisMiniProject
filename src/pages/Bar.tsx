import React from 'react';
import { BarChart as RechartsBarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { appUsageDuration } from '../data/screenData';

export default function BarChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart data={appUsageDuration}>
        <defs>
          <linearGradient id="barBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="barRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
          <linearGradient id="barGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
        <XAxis dataKey="app" stroke="#64748b" axisLine={false} tickLine={false} tickMargin={10} fontSize={12} />
        <YAxis stroke="#64748b" axisLine={false} tickLine={false} tickMargin={10} fontSize={12} />
        <Tooltip cursor={{fill: 'rgba(0,0,0,0.03)'}} contentStyle={{ backgroundColor: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} itemStyle={{ color: '#1e293b', fontWeight: 'bold' }} />
        <Bar dataKey="duration" radius={[6, 6, 0, 0]} animationDuration={1500} animationEasing="ease-out">
          {
            appUsageDuration.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={
                entry.category === 'Sosial Media' ? 'url(#barBlue)' : 
                entry.category === 'Hiburan' ? 'url(#barRed)' : 
                'url(#barGreen)'
              } />
            ))
          }
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
