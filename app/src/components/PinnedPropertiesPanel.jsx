import { useEffect, useState } from 'react'
import { X, ArrowLeft, Pin, MoreHorizontal, Download, ZoomIn, ZoomOut, RotateCw, Maximize2 } from 'lucide-react'
import { cn } from '../lib/utils'
import PropertyTable from './PropertyTable'

// ── Property detail content (reused from PropertyPanel) ───────────────────────

const SUMMARY_DATA = {
  legalDescription: 'N 1/2 of NE 1/4 or Lots 1 and 2, in Section 6, Township 5 North, Range 12 West, Indian Meridian, Comanche County, Oklahoma.',
  propertyInfo: [
    { label: 'Parcel', value: '1/1' },
    { label: 'State', value: 'Oklahoma' },
    { label: 'County', value: 'Comanche' },
    { label: 'District', value: '7' },
    { label: 'Subdivision', value: 'N/A' },
    { label: 'Lot Numbers', value: '1, 2' },
  ],
  plssInfo: [
    { label: 'PLSS', value: 'Sec. 6 5N 12W' },
    { label: 'Quarter (Aliquot)', value: 'N/2 NE/4' },
    { label: 'PLSS Lot Numbers', value: '1, 2' },
  ],
  sourceDocs: [
    { page: 'Page 1', file: 'DEED-15066-file0001_page_0001.jpg' },
    { page: 'Page 2', file: 'DEED-15066-file0001_page_0002.jpg' },
    { page: 'Page 3', file: 'DEED-15066-file0001_page_0003.jpg' },
  ],
  instrumentDetails: [
    { label: 'Instrument Type', value: 'Conveyance' },
    { label: 'Deed Type', value: 'Deed' },
    { label: 'Book', value: '405' },
    { label: 'Page', value: '546' },
    { label: 'Recorded Date', value: '1961-03-08' },
    { label: 'Effective Date', value: '1961-03-06' },
    { label: 'Document ID', value: '512' },
    { label: 'Grantors', value: 'Carl Hendricks, Vera Hendricks' },
    { label: 'Grantees', value: 'State of Oklahoma' },
  ],
}

const RAW_DATA = [
  { label: 'uuid', value: '89b3f56a-c253-4751-bd89-590abacf6c2' },
  { label: 'source_file', value: 'DEED-15066-file0001_page_000.jpg' },
  { label: 'state', value: 'OKLAHOMA' },
  { label: 'county', value: 'COMANCHE' },
  { label: 'district', value: '7' },
  { label: 'section', value: '14' },
  { label: 'township', value: '4N' },
  { label: 'range', value: '12W' },
  { label: 'instrument_type', value: 'Right of Way' },
  { label: 'deed_type', value: 'Right of Way' },
  { label: 'book', value: '512' },
  { label: 'page', value: '88' },
  { label: 'recorded_date', value: '1961-03-08T00:00:00' },
  { label: 'grantors', value: 'Carl Hendricks, Vera Hendricks' },
  { label: 'grantees', value: 'State of Oklahoma' },
]

function SummaryTab() {
  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5">
      <div>
        <p className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider mb-2">Legal Description</p>
        <div className="bg-[#f0f4f8] rounded-lg p-3 text-sm text-[#00233a] leading-relaxed">
          {SUMMARY_DATA.legalDescription}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider mb-2">Property Information</p>
          <div className="flex flex-col gap-1">
            {SUMMARY_DATA.propertyInfo.map(({ label, value }) => (
              <div key={label}>
                <span className="text-xs text-[#5a6b7b]">{label} </span>
                <span className="text-xs font-medium text-[#00233a]">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider mb-2">PLSS Information</p>
          <div className="flex flex-col gap-1">
            {SUMMARY_DATA.plssInfo.map(({ label, value }) => (
              <div key={label}>
                <span className="text-xs text-[#5a6b7b]">{label} </span>
                <span className="text-xs font-medium text-[#00233a]">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider mb-2">Document Information</p>
        <table className="w-full text-xs mb-3">
          <thead>
            <tr className="border-b border-[#e2e8f0]">
              <th className="text-left py-1.5 text-[#5a6b7b] font-semibold">Source Docs (3)</th>
              <th className="text-left py-1.5 text-[#5a6b7b] font-semibold">Image/Link</th>
            </tr>
          </thead>
          <tbody>
            {SUMMARY_DATA.sourceDocs.map(({ page, file }) => (
              <tr key={page} className="border-b border-[#e2e8f0]">
                <td className="py-1.5 text-[#00233a]">{page}</td>
                <td className="py-1.5">
                  <a href="#" className="text-[#16a3d6] hover:underline" onClick={e => e.preventDefault()}>
                    {file}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-1">
          {SUMMARY_DATA.instrumentDetails.map(({ label, value }) => (
            <div key={label} className="flex gap-1">
              <span className="text-xs text-[#5a6b7b] shrink-0">• {label}:</span>
              <span className="text-xs font-medium text-[#00233a]">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DataTab() {
  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="flex flex-col divide-y divide-[#e2e8f0]">
        {RAW_DATA.map(({ label, value }) => (
          <div key={label} className="flex gap-3 py-2">
            <span className="text-xs font-medium text-[#5a6b7b] w-32 shrink-0">{label}</span>
            <span className="text-xs text-[#00233a] break-all">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SourceDocsTab() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#e2e8f0] bg-[#fafbfc] sticky top-0 z-10">
        <span className="text-xs font-medium text-[#00233a]">12 / 131 → 0.001.jpg</span>
        <div className="flex items-center gap-1.5">
          <button className="p-1 rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"><Download size={14} /></button>
          <button className="p-1 rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"><Pin size={14} /></button>
        </div>
      </div>
      <div className="relative m-3">
        <div className="bg-[#e8edf3] rounded-lg overflow-hidden relative" style={{ minHeight: '300px' }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-20 border-2 border-[#5a6b7b]/30 rounded flex items-center justify-center">
              <div className="w-10 h-12 bg-[#5a6b7b]/20 rounded flex items-center justify-center">
                <span className="text-[#5a6b7b] text-xs font-mono">PDF</span>
              </div>
            </div>
            <span className="text-xs text-[#5a6b7b]">DEED-15066-file0001_page_0001.jpg</span>
            <div className="w-32 h-2 bg-[#5a6b7b]/20 rounded" />
            <div className="w-28 h-2 bg-[#5a6b7b]/20 rounded" />
          </div>
          <div className="absolute bottom-3 right-3 flex flex-col gap-1">
            {[ZoomOut, ZoomIn, RotateCw, Maximize2].map((Icon, i) => (
              <button key={i} className="w-7 h-7 bg-white border border-[#e2e8f0] rounded shadow-sm flex items-center justify-center text-[#5a6b7b] hover:bg-[#f0f4f8] transition-colors">
                <Icon size={12} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const TABS = ['Summary', 'Data', 'Source Docs']

// ── Main component ─────────────────────────────────────────────────────────────

export default function PinnedPropertiesPanel({ rows, initialRow, onClose }) {
  const [view, setView] = useState(initialRow ? 'detail' : 'list')
  const [selectedRow, setSelectedRow] = useState(initialRow || null)
  const [selectedId, setSelectedId] = useState(initialRow?.id || null)
  const [pinnedRows, setPinnedRows] = useState(rows)
  const [activeTab, setActiveTab] = useState('Summary')
  const [rowPinned, setRowPinned] = useState(false)

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const handleRowClick = (row) => {
    setSelectedRow(row)
    setSelectedId(row.id)
    setActiveTab('Summary')
    setView('detail')
  }

  const handleTogglePin = (id) => {
    setPinnedRows(prev => prev.map(r => r.id === id ? { ...r, pinned: !r.pinned } : r))
  }

  const handleBack = () => {
    setView('list')
    setSelectedRow(null)
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-row-reverse">
      {/* Panel */}
      <div className="h-full w-[400px] bg-white border-l border-[#e2e8f0] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] flex-shrink-0 min-h-[48px]">
          {view === 'list' ? (
            <>
              <span className="font-semibold text-sm text-[#00233a]">Properties ({rows.length})</span>
              <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
                <X size={15} />
              </button>
            </>
          ) : (
            <>
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-sm min-w-0">
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1 text-[#5a6b7b] hover:text-[#00233a] transition-colors shrink-0"
                >
                  <ArrowLeft size={13} />
                  <span className="font-semibold">Properties ({rows.length})</span>
                </button>
                <span className="text-[#cbd5e1]">›</span>
                <span className="font-semibold text-[#00233a] truncate">Property</span>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
                  <MoreHorizontal size={15} />
                </button>
                <button
                  onClick={() => setRowPinned(v => !v)}
                  className={cn(
                    'w-7 h-7 flex items-center justify-center rounded transition-colors',
                    rowPinned ? 'bg-[#f5543a]/10 text-[#f5543a]' : 'hover:bg-[#f0f4f8] text-[#5a6b7b]'
                  )}
                >
                  <Pin size={14} className={rowPinned ? 'fill-[#f5543a]' : ''} />
                </button>
                <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
                  <X size={15} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Content */}
        {view === 'list' ? (
          <div className="flex-1 min-h-0 overflow-auto">
            <PropertyTable
              rows={pinnedRows}
              selectedId={selectedId}
              onRowClick={handleRowClick}
              onTogglePin={handleTogglePin}
              forceLayout="medium"
            />
          </div>
        ) : (
          <>
            {/* Selected row summary strip */}
            {selectedRow && (
              <div className="px-4 py-2.5 bg-[#f5543a]/5 border-b border-[#e2e8f0] flex-shrink-0">
                <div className="text-xs font-medium text-[#00233a] truncate">{selectedRow.grantorGrantee}</div>
                <div className="text-[11px] text-[#5a6b7b] mt-0.5">
                  {selectedRow.deedType} · {selectedRow.acreage} ac · {selectedRow.recordedDate}
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="flex border-b border-[#e2e8f0] flex-shrink-0">
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'flex-1 py-2.5 text-xs font-semibold transition-colors',
                    activeTab === tab
                      ? 'text-[#00233a] border-b-2 border-[#00233a]'
                      : 'text-[#5a6b7b] hover:text-[#00233a]'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              {activeTab === 'Summary' && <SummaryTab />}
              {activeTab === 'Data' && <DataTab />}
              {activeTab === 'Source Docs' && <SourceDocsTab />}
            </div>
          </>
        )}
      </div>

      {/* Backdrop */}
      <div className="flex-1 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
    </div>
  )
}
