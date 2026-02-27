import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { hourlyUsage, weeklyUsage } from '../data/mockData'

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm shadow-xl">
        <p className="text-slate-300 mb-0.5">{label}</p>
        <p className="text-white font-semibold">{payload[0].value} {unit}</p>
      </div>
    )
  }
  return null
}

export default function UsageChart() {
  const [view, setView] = useState('today')

  const isToday = view === 'today'
  const data = isToday ? hourlyUsage : weeklyUsage
  const dataKey = isToday ? 'kw' : 'kwh'
  const xKey = isToday ? 'time' : 'day'
  const unit = isToday ? 'kW' : 'kWh'

  return (
    <div className="bg-slate-800 rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Consumption</h2>
        <div className="flex gap-1 bg-slate-700 rounded-lg p-1">
          {['today', 'week'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                view === v
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {v === 'today' ? 'Today' : 'This week'}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        {isToday ? (
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey={xKey} tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} interval={3} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip unit={unit} />} />
            <Area type="monotone" dataKey={dataKey} stroke="#3b82f6" strokeWidth={2} fill="url(#usageGrad)" dot={false} />
          </AreaChart>
        ) : (
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey={xKey} tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip unit={unit} />} cursor={{ fill: '#1e293b' }} />
            <Bar dataKey={dataKey} fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
