import React from 'react';
import { Activity, Flame, Target, TrendingUp, Info, Smartphone, Clock, LayoutGrid } from 'lucide-react';
import { motion } from 'framer-motion';
import { kpiData, rawDataset, dashboardInsights } from './data/screenData';

// Import modular charts from components/pages
import LineChartComponent from './pages/Line';
import PieChartComponent from './pages/Pie';
import BarChartComponent from './pages/Bar';

function App() {
  return (
    <div className="min-h-screen p-6 md:p-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 mb-2 flex items-center gap-3">
          <Smartphone className="text-blue-500" size={36} />
          Screen Time<span className="text-blue-500">Analytics</span>
        </h1>
        <p className="text-slate-500">Analisis Screen Time Mahasiswa Selama 1 Minggu</p>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard 
          title="Total Waktu Layar" 
          value={`${kpiData.totalHours} Jam`} 
          icon={<Clock size={24} className="text-blue-500" />} 
          trend="Selama 7 Hari"
          delay={0.1}
        />
        <KPICard 
          title="Rata-rata Harian" 
          value={`${kpiData.avgHoursPerDay} Jam`} 
          icon={<Activity size={24} className="text-green-500" />} 
          trend="Per Hari"
          delay={0.2}
        />
        <KPICard 
          title="Aplikasi Terfavorit" 
          value={kpiData.mostUsedApp} 
          icon={<Flame size={24} className="text-orange-500" />} 
          trend="9.5 Jam masing-masing"
          delay={0.3}
        />
        <KPICard 
          title="Hari Paling Aktif" 
          value={kpiData.mostActiveDay} 
          icon={<Target size={24} className="text-purple-500" />} 
          trend="Puncak Hiburan"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Modular Line Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-panel rounded-xl p-6 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-800">Screen Time Harian (Jam)</h2>
            <TrendingUp className="text-blue-500" size={20} />
          </div>
          <div className="h-72">
            <LineChartComponent />
          </div>
        </motion.div>

        {/* Modular Pie Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="glass-panel rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-800">Kategori Penggunaan</h2>
            <LayoutGrid className="text-purple-500" size={20} />
          </div>
          <div className="h-64">
            <PieChartComponent />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Insights Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-panel rounded-xl p-6 lg:col-span-1 bg-gradient-to-br from-white to-blue-50 border-l-4 border-l-blue-500 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-6 text-blue-500">
            <Info size={24} />
            <h2 className="text-xl font-semibold text-slate-800">Data Insights</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm text-slate-400 uppercase font-bold tracking-wider mb-2">Insight Utama</h3>
              <p className="text-slate-700 text-sm leading-relaxed">{dashboardInsights.insight}</p>
            </div>
            <div>
              <h3 className="text-sm text-slate-400 uppercase font-bold tracking-wider mb-2">Tren Terlihat</h3>
              <p className="text-slate-700 text-sm leading-relaxed">{dashboardInsights.trend}</p>
            </div>
            <div>
              <h3 className="text-sm text-green-600 uppercase font-bold tracking-wider mb-2">Rekomendasi</h3>
              <p className="text-slate-700 text-sm leading-relaxed">{dashboardInsights.recommendation}</p>
            </div>
          </div>
        </motion.div>

        {/* Modular Bar Chart & Table Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bar Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-panel rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Durasi per Aplikasi (Jam)</h2>
              <Smartphone className="text-blue-500" size={18} />
            </div>
            <div className="h-48">
              <BarChartComponent />
            </div>
          </motion.div>

          {/* Data Table */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass-panel rounded-xl p-6 overflow-hidden"
          >
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Dataset Penggunaan Aplikasi</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                    <th className="pb-3 pt-2 px-4 font-semibold">Hari</th>
                    <th className="pb-3 pt-2 px-4 font-semibold">Aplikasi</th>
                    <th className="pb-3 pt-2 px-4 font-semibold">Kategori</th>
                    <th className="pb-3 pt-2 px-4 font-semibold">Durasi</th>
                  </tr>
                </thead>
                <tbody>
                  {rawDataset.map((data, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-700">{data.day}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-700">{data.app}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                          ${data.category === 'Belajar' ? 'bg-green-100 text-green-700' : ''}
                          ${data.category === 'Sosial Media' ? 'bg-blue-100 text-blue-700' : ''}
                          ${data.category === 'Hiburan' ? 'bg-red-100 text-red-700' : ''}
                        `}>
                          {data.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{data.duration} Jam</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Sub Component for KPI Cards
function KPICard({ title, value, icon, trend, delay }: { title: string, value: string, icon: React.ReactNode, trend: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-6 rounded-xl relative overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="absolute -right-6 -top-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
        {React.cloneElement(icon as React.ReactElement, { size: 100 })}
      </div>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-slate-500 text-sm font-semibold">{title}</h3>
        <div className="p-2 bg-white rounded-lg shadow-sm">
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">{value}</h2>
        <p className="text-xs font-semibold text-green-600">{trend}</p>
      </div>
    </motion.div>
  );
}

export default App;
