import { useEffect, useRef, useState } from 'react'
import { Home, Bell, Settings, Figma, Maximize2, Smartphone } from 'lucide-react'

export default function StatusBar({ isMobile, onToggleMobile, onSendToFigma }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  const now = new Date()
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  const dateStr = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })

  const hour = now.getHours()
  let tariff = { label: 'Standard', color: 'text-yellow-400 bg-yellow-400/10' }
  if (hour >= 22 || hour < 7) tariff = { label: 'Off-peak', color: 'text-emerald-400 bg-emerald-400/10' }
  else if (hour >= 16) tariff = { label: 'Peak', color: 'text-red-400 bg-red-400/10' }

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
          <Home className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-tight">Home Monitor</h1>
          <p className="text-slate-400 text-xs">{dateStr}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tariff.color}`}>
          {tariff.label} rate
        </span>
        <span className="text-slate-400 text-sm hidden sm:block">{timeStr}</span>

        <button className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors relative">
          <Bell className="w-4 h-4 text-slate-400" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>

        {/* Settings + dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(o => !o)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors
              ${dropdownOpen ? 'bg-slate-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-400'}`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
              {/* Send to Figma */}
              <button
                onClick={() => { onSendToFigma(); setDropdownOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-200 hover:bg-slate-700 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <Figma className="w-3.5 h-3.5 text-violet-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Send to Figma</p>
                  <p className="text-slate-500 text-xs">Capture current design</p>
                </div>
              </button>

              <div className="h-px bg-slate-700 mx-3" />

              {/* Width toggle */}
              <button
                onClick={() => { onToggleMobile(); setDropdownOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-200 hover:bg-slate-700 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  {isMobile
                    ? <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
                    : <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                  }
                </div>
                <div className="text-left">
                  <p className="font-medium">{isMobile ? 'Full screen' : '440px view'}</p>
                  <p className="text-slate-500 text-xs">{isMobile ? 'Expand to full width' : 'Preview mobile layout'}</p>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
