import { Zap, TrendingDown, TrendingUp } from 'lucide-react'

export default function CurrentUsage({ watts }) {
  const kw = (watts / 1000).toFixed(2)
  const costPerHour = ((watts / 1000) * 0.28).toFixed(3)
  const vsAvg = -8.3 // percent vs daily average

  return (
    <div className="bg-slate-800 rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Live Usage</span>
        <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold bg-emerald-400/10 px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          Live
        </span>
      </div>

      <div className="flex items-end gap-3">
        <div className="flex items-center gap-2">
          <Zap className="w-8 h-8 text-yellow-400 fill-yellow-400/20" />
          <span className="text-5xl font-bold tracking-tight">{kw}</span>
        </div>
        <span className="text-slate-400 text-xl mb-1">kW</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-700/50 rounded-xl p-3">
          <p className="text-slate-400 text-xs mb-1">Cost / hour</p>
          <p className="text-white font-semibold">${costPerHour}</p>
        </div>
        <div className="bg-slate-700/50 rounded-xl p-3">
          <p className="text-slate-400 text-xs mb-1">vs. avg</p>
          <div className="flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
            <p className="text-emerald-400 font-semibold">{Math.abs(vsAvg)}% lower</p>
          </div>
        </div>
      </div>
    </div>
  )
}
