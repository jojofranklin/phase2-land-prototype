import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Upload, CheckCircle2, History, AlertTriangle, Layers, Ruler, Download,
  MousePointer2, Square, Clock, PenLine, HardDrive, FileText, FileSearch,
  Users, GitBranch, Compass, MapPin, ShieldCheck, Search, Sparkles,
} from 'lucide-react'
import { cn } from '../lib/utils'
import MapView from './MapView'
import ParcelListView from './ParcelListView'
import ReviewChatPanel from './ReviewChatPanel'
import Toast from './Toast'

const PROCESSING_STEPS = [
  { id: 0, label: 'Receiving files...', icon: HardDrive },
  { id: 1, label: 'Extracting text from deeds...', icon: FileText },
  { id: 2, label: 'Parsing legal descriptions...', icon: FileSearch },
  { id: 3, label: 'Identifying grantors and grantees...', icon: Users },
  { id: 4, label: 'Building chain of title graph...', icon: GitBranch },
  { id: 5, label: 'Resolving PLSS coordinates...', icon: Compass },
  { id: 6, label: 'Drawing parcel shapes on map...', icon: MapPin },
  { id: 7, label: 'Validating geometry...', icon: ShieldCheck },
  { id: 8, label: 'Indexing for search...', icon: Search },
  { id: 9, label: 'Preparing your data...', icon: Sparkles },
]

const MAP_REVEAL_STEP = 6

const TOOLBAR_ACTIONS = [
  { id: 'distance', icon: Ruler, label: 'Distance' },
  { id: 'area', icon: PenLine, label: 'Area' },
  { id: 'export', icon: Download, label: 'Export' },
  { id: 'select', icon: MousePointer2, label: 'Select' },
  { id: 'group', icon: Square, label: 'Group' },
  { id: 'groups', icon: Layers, label: 'Groups' },
  { id: 'timeline', icon: Clock, label: 'Timeline' },
]

// ── Upload Step ───────────────────────────────────────────────
function UploadStep({ onStart }) {
  const [dragging, setDragging] = useState(false)
  const [fileReceipt, setFileReceipt] = useState(null)
  const fileInputRef = useRef(null)

  const handleFiles = () => {
    setFileReceipt({ name: 'Comanche County Batch 4', count: 47, size: '1.2 GB' })
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-16 py-12 max-w-2xl mx-auto w-full">
      <div className="w-full">
        <div className="mb-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#f0f4f8] flex items-center justify-center mx-auto mb-4">
            <Upload size={26} className="text-[#00233a]" />
          </div>
          <h2 className="text-2xl font-bold text-[#00233a] mb-2">Import Deed Data</h2>
          <p className="text-sm text-[#5a6b7b]">Upload deed documents and Phase2_Land will extract, parse, and map everything automatically.</p>
        </div>

        {!fileReceipt ? (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles() }}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              'border-2 border-dashed rounded-2xl p-12 flex flex-col items-center gap-4 cursor-pointer transition-all',
              dragging ? 'border-[#16a3d6] bg-[#16a3d6]/5' : 'border-[#e2e8f0] bg-[#f8fafc] hover:border-[#00233a]/30 hover:bg-[#f0f4f8]'
            )}
          >
            <div className="text-center">
              <p className="text-base font-semibold text-[#00233a]">Drag &amp; drop files here</p>
              <p className="text-sm text-[#5a6b7b] mt-1">Or click to browse · Max size 1GB</p>
            </div>
            <button
              type="button"
              className="px-6 py-2.5 rounded-xl bg-[#00233a] text-white text-sm font-semibold hover:bg-[#00233a]/90 transition-colors"
              onClick={(e) => { e.stopPropagation(); handleFiles() }}
            >
              Browse Files
            </button>
            <p className="text-xs text-[#5a6b7b]">Accepts PDF, JPG batches</p>
            <input ref={fileInputRef} type="file" multiple accept=".pdf,.jpg,.jpeg" className="hidden" onChange={handleFiles} />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="bg-[#f0f4f8] rounded-xl p-5 border border-[#e2e8f0]">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-[#00233a]">{fileReceipt.name}</p>
                  <p className="text-xs text-[#5a6b7b] mt-0.5">{fileReceipt.count} files · {fileReceipt.size}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#00233a]/10 flex items-center justify-center">
                  <Upload size={16} className="text-[#00233a]" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'File type', value: 'PDF, JPG' },
                  { label: 'Est. records', value: '~124 deeds' },
                  { label: 'County', value: 'Comanche, OK' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-white rounded-lg p-2.5">
                    <p className="text-[10px] text-[#5a6b7b] mb-0.5">{label}</p>
                    <p className="text-xs font-semibold text-[#00233a]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onStart}
                className="flex-1 py-3 rounded-xl bg-[#00233a] text-white font-semibold text-sm hover:bg-[#00233a]/90 transition-colors"
              >
                Start Processing →
              </button>
              <button
                onClick={() => setFileReceipt(null)}
                className="px-4 py-3 rounded-xl border border-[#e2e8f0] text-[#5a6b7b] text-sm hover:bg-[#f0f4f8] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Processing Panel with step-reveal callback ────────────────
function ProcessingPanelWithCallback({ onComplete, onStepReveal }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= PROCESSING_STEPS.length) return
    const t = setTimeout(() => {
      const next = visibleCount + 1
      setVisibleCount(next)
      onStepReveal(next - 1)
    }, 3000)
    return () => clearTimeout(t)
  }, [visibleCount, onStepReveal])

  useEffect(() => {
    if (visibleCount === 0) return
    const t = setTimeout(() => {
      setCompletedCount(c => Math.min(c + 1, visibleCount - 1))
    }, 1800)
    return () => clearTimeout(t)
  }, [visibleCount, completedCount])

  useEffect(() => {
    if (completedCount >= PROCESSING_STEPS.length - 1 && visibleCount >= PROCESSING_STEPS.length) {
      const t = setTimeout(onComplete, 700)
      return () => clearTimeout(t)
    }
  }, [completedCount, visibleCount, onComplete])

  const activeIndex = visibleCount - 1
  const activeStep = PROCESSING_STEPS[Math.max(0, activeIndex)] || PROCESSING_STEPS[0]
  const ActiveIcon = activeStep.icon

  return (
    <div className="flex flex-col h-full bg-[#00233a] overflow-y-auto">
      <div className="flex flex-col items-center w-full max-w-[440px] mx-auto px-6 pt-10 pb-8">

        {/* Hero: animated icon + current step label */}
        <div className="flex flex-col items-center text-center mb-10" style={{ animation: 'stepFadeIn 0.4s ease forwards' }} key={activeIndex}>
          <div
            className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mb-5"
            style={{ animation: 'iconFloat 2.4s ease-in-out infinite, iconGlow 2.4s ease-in-out infinite' }}
          >
            <ActiveIcon size={36} className="text-[#16a3d6]" />
          </div>
          <h2 className="text-2xl font-bold text-white leading-snug">
            {activeStep.label.replace('...', '')}
          </h2>
          <div className="flex gap-1 mt-3">
            {[0,1,2].map(i => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#16a3d6] block"
                style={{ animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
            ))}
          </div>
        </div>

        {/* Checklist */}
        <div className="flex flex-col gap-3 w-full">
          {PROCESSING_STEPS.map((step, i) => {
            if (i >= visibleCount) return null
            const isCompleted = i < completedCount
            const isActive = i === activeIndex && !isCompleted
            const StepIcon = step.icon
            return (
              <div
                key={step.id}
                className="flex items-center justify-between"
                style={{ animation: 'stepFadeIn 0.4s ease forwards' }}
              >
                <div className="flex items-center gap-3">
                  <StepIcon
                    size={14}
                    className={cn(
                      'flex-shrink-0 transition-colors',
                      isActive ? 'text-[#16a3d6]' : isCompleted ? 'text-white/20' : 'text-white/30'
                    )}
                  />
                  <span className={cn(
                    'text-sm transition-colors',
                    isCompleted ? 'text-white/30' : isActive ? 'text-white font-medium' : 'text-white/50'
                  )}>
                    {step.label}
                  </span>
                </div>
                <div className="w-5 flex items-center justify-center flex-shrink-0">
                  {isCompleted && <span className="text-[#16a3d6] text-sm">✓</span>}
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#16a3d6] block" style={{ animation: 'processingPulse 1s ease-in-out infinite' }} />}
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-[11px] text-white/20 mt-8 text-center leading-relaxed">
          This may take a few minutes. Feel free to explore the app — we'll notify you when it's ready.
        </p>
      </div>
    </div>
  )
}

// ── Review Map Toolbar ────────────────────────────────────────
function ReviewMapToolbar({ mapMode, onMapModeChange, activeTools, onToolToggle }) {
  return (
    <div className="absolute top-3 left-3 z-10 flex items-center bg-white border border-[#e2e8f0] rounded-xl shadow-md px-2 py-1.5 gap-1.5">
      <div className="flex items-center bg-[#f0f4f8] rounded-full p-0.5 gap-0">
        {['Map', 'List'].map((mode) => (
          <button
            key={mode}
            onClick={() => onMapModeChange(mode.toLowerCase())}
            className={cn(
              'flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full transition-all',
              mapMode === mode.toLowerCase() ? 'bg-white shadow-sm text-[#00233a]' : 'text-[#5a6b7b] hover:text-[#00233a]'
            )}
          >
            {mode}
          </button>
        ))}
      </div>
      <div className="w-px h-5 bg-[#e2e8f0] mx-0.5" />
      <button className="flex items-center gap-1.5 bg-[#f0f4f8] hover:bg-[#e2e8f0] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#00233a] transition-colors border border-[#e2e8f0]">
        <Layers size={13} />
        Layers
      </button>
      <div className="flex items-center pl-1.5 border-l border-[#e2e8f0] gap-0.5">
        {TOOLBAR_ACTIONS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onToolToggle(id)}
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-all',
              activeTools.includes(id) ? 'bg-[#f0f4f8] text-[#00233a] font-semibold' : 'text-[#5a6b7b] hover:bg-[#f0f4f8] hover:text-[#00233a]'
            )}
          >
            <Icon size={12} />
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Main ImportView ───────────────────────────────────────────
export default function ImportView({ onExplore, onShowHistory, onProcessingStart, onProcessingEnd }) {
  const [flow, setFlow] = useState('upload') // 'upload' | 'processing' | 'review'
  const [mapVisible, setMapVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [transitioning, setTransitioning] = useState(false)
  const [mapMode, setMapMode] = useState('map')
  const [activeTools, setActiveTools] = useState([])
  const [selectedParcelId, setSelectedParcelId] = useState(null)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    if (flow !== 'processing') return
    if (activeStep >= MAP_REVEAL_STEP && !mapVisible) {
      setMapVisible(true)
    }
  }, [activeStep, flow, mapVisible])

  const handleStepReveal = useCallback((index) => {
    setActiveStep(index)
  }, [])

  const handleStartProcessing = () => {
    setFlow('processing')
    onProcessingStart?.()
  }

  const handleProcessingComplete = () => {
    // Brief pause then transition to review
    setTransitioning(true)
    setTimeout(() => {
      setFlow('review')
      setTransitioning(false)
      onProcessingEnd?.()
    }, 400)
  }

  const handlePublish = () => {
    setShowToast(true)
  }

  const handleDiscard = () => {
    setFlow('upload')
    setMapVisible(false)
    setActiveStep(-1)
  }

  const isFullScreen = flow === 'upload' || (flow === 'processing' && !mapVisible)

  // Review mode: render standard chat+map layout
  if (flow === 'review') {
    return (
      <div className="flex flex-1 min-h-0 overflow-hidden" style={{ animation: 'stepFadeIn 0.5s ease forwards' }}>
        {/* Left: Review chat panel */}
        <div className="w-80 flex-shrink-0 bg-white border-r border-[#e2e8f0] flex flex-col min-h-0">
          <ReviewChatPanel
            onPublish={handlePublish}
            onDiscard={handleDiscard}
          />
        </div>
        {/* Right: Map or List with toolbar */}
        <div className="flex-1 relative overflow-hidden flex flex-col">
          <ReviewMapToolbar
            mapMode={mapMode}
            onMapModeChange={setMapMode}
            activeTools={activeTools}
            onToolToggle={(id) => setActiveTools(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id])}
          />
          {mapMode === 'list' ? (
            <div className="flex-1 overflow-hidden flex flex-col pt-[52px]">
              <ParcelListView onRowClick={() => {}} />
            </div>
          ) : (
            <MapView
              selectedParcelId={selectedParcelId}
              onParcelClick={(props, id) => setSelectedParcelId(id)}
            />
          )}
        </div>
        {/* Toast */}
        {showToast && (
          <Toast
            message="Data published successfully."
            onDismiss={() => setShowToast(false)}
          />
        )}
      </div>
    )
  }

  // Upload / Processing states
  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* Left panel */}
      <div
        className="flex flex-col min-h-0 transition-[width] duration-[400ms] ease-in-out overflow-hidden"
        style={{ width: isFullScreen ? '100%' : '50%', flexShrink: 0 }}
      >
        {flow === 'upload' && (
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] flex-shrink-0 bg-white">
            <div className="flex items-center gap-2">
              <Upload size={15} className="text-[#5a6b7b]" />
              <span className="text-sm font-semibold text-[#00233a]">Data Import</span>
            </div>
            <button
              onClick={onShowHistory}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-[#f0f4f8] text-xs text-[#5a6b7b] hover:text-[#00233a] transition-colors"
            >
              <History size={13} />
              Import History
            </button>
          </div>
        )}
        <div className="flex-1 min-h-0 overflow-hidden" style={{ opacity: transitioning ? 0 : 1, transition: 'opacity 0.3s ease' }}>
          {flow === 'upload' && <UploadStep onStart={handleStartProcessing} />}
          {flow === 'processing' && (
            <ProcessingPanelWithCallback
              onComplete={handleProcessingComplete}
              onStepReveal={handleStepReveal}
            />
          )}
        </div>
      </div>

      {/* Right: Map slides in */}
      {(flow === 'processing' || mapVisible) && (
        <div
          className="flex-1 relative overflow-hidden"
          style={{
            opacity: mapVisible ? 1 : 0,
            transform: mapVisible ? 'translateX(0)' : 'translateX(100%)',
            transition: 'opacity 400ms ease, transform 400ms ease',
          }}
        >
          <MapView selectedParcelId={null} onParcelClick={() => {}} />
        </div>
      )}
    </div>
  )
}
