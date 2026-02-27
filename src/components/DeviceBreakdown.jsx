import { Wind, Droplets, Zap, RotateCcw, Thermometer, Lightbulb, Flame, Monitor } from 'lucide-react'
import { devices } from '../data/mockData'

const iconMap = {
  wind: Wind,
  droplets: Droplets,
  zap: Zap,
  loader: RotateCcw,
  thermometer: Thermometer,
  lightbulb: Lightbulb,
  flame: Flame,
  monitor: Monitor,
}

export default function DeviceBreakdown() {
  const totalWatts = devices.filter(d => d.on).reduce((sum, d) => sum + d.watts, 0)

  return (
    <div className="bg-slate-800 rounded-2xl p-6 flex flex-col gap-4">
      <h2 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Devices</h2>

      <div className="flex flex-col gap-2">
        {devices.map((device) => {
          const Icon = iconMap[device.icon]
          const pct = totalWatts > 0 && device.on ? ((device.watts / totalWatts) * 100).toFixed(0) : 0

          return (
            <div key={device.name} className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${device.on ? 'bg-slate-700/50' : 'bg-slate-700/20 opacity-50'}`}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: device.color + '22' }}>
                <Icon className="w-4 h-4" style={{ color: device.color }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-white truncate">{device.name}</span>
                  <span className="text-xs text-slate-400 ml-2 flex-shrink-0">
                    {device.on ? `${device.watts >= 1000 ? (device.watts / 1000).toFixed(1) + ' kW' : device.watts + ' W'}` : 'Off'}
                  </span>
                </div>
                {device.on && (
                  <div className="w-full bg-slate-600 rounded-full h-1">
                    <div
                      className="h-1 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: device.color }}
                    />
                  </div>
                )}
              </div>

              <span className={`text-xs font-medium flex-shrink-0 w-8 text-right ${device.on ? 'text-slate-300' : 'text-slate-600'}`}>
                {device.on ? `${pct}%` : ''}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
