import { useState } from 'react'
import { X, Pin, MoreHorizontal, Download, ZoomIn, ZoomOut, RotateCw, Maximize2 } from 'lucide-react'
import { cn } from '../lib/utils'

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
    { label: 'Recorded Date', value: '1954-07-10' },
    { label: 'Effective Date', value: '1954-07-06' },
    { label: 'Document ID', value: '546' },
    { label: 'Grantors', value: 'Ruth Kimbell, G T Kimbell' },
    { label: 'Grantees', value: 'Kimbell Foundation' },
  ],
}

const RAW_DATA = [
  { label: 'uuid', value: '89b3f56a-c253-4751-bd89-590abac/f6c2' },
  { label: 'source_file', value: 'DEED-15066-file0001_page_000.jpg' },
  { label: 'state', value: 'OKLAHOMA' },
  { label: 'county', value: 'COMANCHE' },
  { label: 'district', value: '7' },
  { label: 'section', value: '6' },
  { label: 'township', value: '5N' },
  { label: 'range', value: '12W' },
  { label: 'quarter_aliquot', value: 'SE 1/4 and N/2 NE/4 and SE 1/4 of NE 1/4 of NE 1/4 of be' },
  { label: 'legal_description', value: 'S 1/2 of Section A, In Township 4 North, Range St Wes...' },
  { label: 'book', value: '405' },
  { label: 'page', value: '546' },
  { label: 'instrument_type', value: 'Conveyance' },
  { label: 'document_type', value: 'Conveyance' },
  { label: 'deed_type', value: 'Deed' },
  { label: 'recorded_date', value: '1954-07-01T00:00:00' },
  { label: 'effective_date', value: '1954-07-06T00:00:00' },
  { label: 'document_id', value: '546' },
  { label: 'grantors', value: 'Ruth Kimbell, G T Kimbell' },
  { label: 'grantees', value: 'Kimbell Foundation' },
  { label: 'summary', value: 'SE 1/4 and N/2 NE/4 and SE 1/4 of NE 1/4 of NE 1/4 of be...' },
  { label: 'subdivision_name', value: 'N/A' },
  { label: 'geometry_source', value: 'geop_lookup' },
]

function SummaryTab() {
  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5">
      {/* Legal Description */}
      <div>
        <p className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider mb-2">Legal Description</p>
        <div className="bg-[#f0f4f8] rounded-lg p-3 text-sm text-[#00233a] leading-relaxed">
          {SUMMARY_DATA.legalDescription}
        </div>
      </div>

      {/* Two-column: Property Info + PLSS */}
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

      {/* Document Information */}
      <div>
        <p className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider mb-2">Document Information</p>
        {/* Source docs table */}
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
        {/* Instrument details */}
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
            <span className="text-xs font-medium text-[#5a6b7b] w-36 shrink-0">{label}</span>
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
      {/* Pagination bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#e2e8f0] bg-[#fafbfc] sticky top-0 z-10">
        <span className="text-xs font-medium text-[#00233a]">12 / 131 → 0.001.jpg</span>
        <div className="flex items-center gap-1.5">
          <button className="p-1 rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
            <Download size={14} />
          </button>
          <button className="p-1 rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
            <Pin size={14} />
          </button>
        </div>
      </div>

      {/* Document image viewer */}
      <div className="relative m-3">
        {/* Placeholder scanned doc */}
        <div className="bg-[#e8edf3] rounded-lg overflow-hidden relative" style={{ minHeight: '400px' }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-20 border-2 border-[#5a6b7b]/30 rounded flex items-center justify-center">
              <div className="w-10 h-12 bg-[#5a6b7b]/20 rounded flex items-center justify-center">
                <span className="text-[#5a6b7b] text-xs font-mono">PDF</span>
              </div>
            </div>
            <span className="text-xs text-[#5a6b7b]">DEED-15066-file0001_page_0001.jpg</span>
            <div className="w-32 h-2 bg-[#5a6b7b]/20 rounded" />
            <div className="w-28 h-2 bg-[#5a6b7b]/20 rounded" />
            <div className="w-24 h-2 bg-[#5a6b7b]/20 rounded" />
          </div>
          {/* Zoom controls overlay */}
          <div className="absolute bottom-3 right-3 flex flex-col gap-1">
            {[ZoomOut, ZoomIn, RotateCw, Maximize2].map((Icon, i) => (
              <button key={i} className="w-7 h-7 bg-white border border-[#e2e8f0] rounded shadow-sm flex items-center justify-center text-[#5a6b7b] hover:bg-[#f0f4f8] transition-colors">
                <Icon size={12} />
              </button>
            ))}
          </div>
        </div>
        {/* Second doc partially visible */}
        <div className="mt-2 bg-[#e8edf3] rounded-lg overflow-hidden" style={{ height: '80px' }}>
          <div className="p-3">
            <span className="text-xs text-[#5a6b7b]">DEED-15066-file0001_page_0002.jpg</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const TABS = ['Summary', 'Data', 'Source Docs']

export default function PropertyPanel({ onClose }) {
  const [activeTab, setActiveTab] = useState('Summary')
  const [pinned, setPinned] = useState(false)

  return (
    // Overlay: positioned absolute, does not push layout
    <div className="absolute top-0 right-0 bottom-0 w-[380px] bg-white border-l border-[#e2e8f0] flex flex-col shadow-xl z-20">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] flex-shrink-0">
        <span className="font-semibold text-sm text-[#00233a]">Property</span>
        <div className="flex items-center gap-1">
          <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
            <MoreHorizontal size={15} />
          </button>
          <button
            onClick={() => setPinned(v => !v)}
            className={cn(
              'w-7 h-7 flex items-center justify-center rounded transition-colors',
              pinned ? 'bg-[#f5543a]/10 text-[#f5543a]' : 'hover:bg-[#f0f4f8] text-[#5a6b7b]'
            )}
          >
            <Pin size={14} className={pinned ? 'fill-[#f5543a]' : ''} />
          </button>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"
          >
            <X size={15} />
          </button>
        </div>
      </div>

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
      {activeTab === 'Summary' && <SummaryTab />}
      {activeTab === 'Data' && <DataTab />}
      {activeTab === 'Source Docs' && <SourceDocsTab />}
    </div>
  )
}
