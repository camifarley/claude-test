import { DollarSign, TrendingDown, Calendar } from 'lucide-react'
import { monthlySummary, tariffSchedule } from '../data/mockData'

export default function CostSummary() {
  const { currentMonth, lastMonth, yearAvg } = monthlySummary
  const savingsVsLast = lastMonth.cost - currentMonth.cost

  return (
    <div className="bg-slate-800 rounded-2xl p-6 flex flex-col gap-5">
      <h2 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Cost Summary</h2>

      {/* This month */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-xs mb-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" /> This month
          </p>
          <p className="text-3xl font-bold">${currentMonth.cost.toFixed(2)}</p>
          <p className="text-slate-400 text-sm mt-0.5">{currentMonth.kwh} kWh consumed</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold justify-end">
            <TrendingDown className="w-4 h-4" />
            ${savingsVsLast.toFixed(2)}
          </div>
          <p className="text-slate-500 text-xs">vs last month</p>
        </div>
      </div>

      {/* Comparison bars */}
      <div className="flex flex-col gap-2">
        {[
          { label: 'This month', value: currentMonth.kwh, max: 700, color: 'bg-blue-500' },
          { label: 'Last month', value: lastMonth.kwh, max: 700, color: 'bg-slate-500' },
          { label: 'Year avg', value: yearAvg.kwh, max: 700, color: 'bg-slate-600' },
        ].map(({ label, value, max, color }) => (
          <div key={label} className="flex items-center gap-3">
            <span className="text-slate-400 text-xs w-24 flex-shrink-0">{label}</span>
            <div className="flex-1 bg-slate-700 rounded-full h-2">
              <div className={`h-2 rounded-full ${color}`} style={{ width: `${(value / max) * 100}%` }} />
            </div>
            <span className="text-slate-300 text-xs w-16 text-right">{value} kWh</span>
          </div>
        ))}
      </div>

      {/* Tariff */}
      <div>
        <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Tariff Schedule</p>
        <div className="grid grid-cols-3 gap-2">
          {tariffSchedule.map(({ period, hours, rate }) => (
            <div key={period} className="bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-white text-xs font-semibold">{period}</p>
              <p className="text-slate-400 text-xs mt-0.5">{hours}</p>
              <p className="text-blue-400 font-bold mt-1">${rate}/kWh</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
