import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ message, onDismiss, duration = 3500 }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onDismiss, 300)
    }, duration)
    return () => clearTimeout(t)
  }, [duration, onDismiss])

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300"
      style={{ opacity: visible ? 1 : 0, transform: `translateX(-50%) translateY(${visible ? 0 : 8}px)` }}
    >
      <div className="flex items-center gap-2.5 bg-[#00233a] text-white px-4 py-3 rounded-xl shadow-xl">
        <CheckCircle2 size={16} className="text-[#16a3d6] shrink-0" />
        <span className="text-sm font-medium">{message}</span>
        <button onClick={() => { setVisible(false); setTimeout(onDismiss, 300) }} className="ml-1 text-white/50 hover:text-white transition-colors">
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
