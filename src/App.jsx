import { useState, useCallback } from 'react'
import StatusBar from './components/StatusBar'
import CurrentUsage from './components/CurrentUsage'
import UsageChart from './components/UsageChart'
import DeviceBreakdown from './components/DeviceBreakdown'
import CostSummary from './components/CostSummary'
import { devices } from './data/mockData'

const currentWatts = devices.filter(d => d.on).reduce((sum, d) => sum + d.watts, 0)

export default function App() {
  const [isMobile, setIsMobile] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }, [])

  const handleSendToFigma = useCallback(() => {
    if (window.figma?.captureForDesign) {
      showToast('Captured! Check the Figma toolbar.', 'success')
      window.figma.captureForDesign({ selector: 'body' })
    } else if (document.querySelector('[data-figma-capture]')) {
      document.querySelector('[data-figma-capture]').click()
      showToast('Sending to Figma…', 'info')
    } else {
      showToast('Use the Figma toolbar in your browser to capture.', 'info')
    }
  }, [showToast])

  const handleToggleMobile = useCallback(() => {
    setIsMobile(prev => !prev)
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <div
        className="flex flex-col flex-1 transition-all duration-300"
        style={isMobile ? { maxWidth: 440, margin: '0 auto', width: '100%' } : {}}
      >
        <StatusBar
          isMobile={isMobile}
          onToggleMobile={handleToggleMobile}
          onSendToFigma={handleSendToFigma}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full">
          <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'}`}>
            <div className="flex flex-col gap-4">
              <CurrentUsage watts={currentWatts} />
              <CostSummary />
            </div>
            <div className={`flex flex-col gap-4 ${isMobile ? '' : 'lg:col-span-2'}`}>
              <UsageChart />
              <DeviceBreakdown />
            </div>
          </div>
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-xl text-sm font-medium shadow-xl transition-all z-50
          ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-100'}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}
