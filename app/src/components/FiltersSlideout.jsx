import { useEffect, useState } from 'react'
import { X, ChevronDown } from 'lucide-react'
import { cn } from '../lib/utils'

const DEED_TYPES = ['Right of Way', 'Easement', 'Conveyance', 'BIA', 'Warranty Deed']
const COUNTIES = ['Comanche', 'Caddo', 'Kiowa', 'Grady', 'Stephens', 'Cotton']
const DISTRICTS = ['7', '8', '9', '10', '11', '12']

const SECTIONS = [
  { key: 'dateRange',  label: 'Date Range' },
  { key: 'deedType',   label: 'Deed Type' },
  { key: 'status',     label: 'Status' },
  { key: 'county',     label: 'County' },
  { key: 'district',   label: 'District' },
  { key: 'plss',       label: 'Section / Township / Range' },
]

export default function FiltersSlideout({ onClose, onApply }) {
  const [open, setOpen] = useState(['deedType', 'status'])
  const [deedTypes, setDeedTypes] = useState([])
  const [status, setStatus] = useState('')
  const [counties, setCounties] = useState([])
  const [districts, setDistricts] = useState([])
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [section, setSection] = useState('')
  const [township, setTownship] = useState('')
  const [range, setRange] = useState('')

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const toggleSection = (key) => {
    setOpen(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])
  }

  const toggleCheck = (arr, setArr, val) => {
    setArr(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val])
  }

  const activeCount = [
    (dateFrom || dateTo) ? 1 : 0,
    deedTypes.length,
    status ? 1 : 0,
    counties.length,
    districts.length,
    (section || township || range) ? 1 : 0,
  ].reduce((a, b) => a + b, 0)

  const handleClear = () => {
    setDeedTypes([])
    setStatus('')
    setCounties([])
    setDistricts([])
    setDateFrom('')
    setDateTo('')
    setSection('')
    setTownship('')
    setRange('')
  }

  const handleApply = () => {
    const active = []
    deedTypes.forEach(d => active.push({ id: `dt-${d}`, label: `Deed Type: ${d}` }))
    if (status) active.push({ id: 'status', label: `Status: ${status}` })
    counties.forEach(c => active.push({ id: `co-${c}`, label: `County: ${c}` }))
    onApply?.(active)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-row-reverse">
      {/* Panel */}
      <div className="h-full w-[360px] bg-[#f8fafc] border-l border-[#e2e8f0] flex flex-col shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] flex-shrink-0">
          <span className="font-semibold text-sm text-[#00233a]">
            Filters {activeCount > 0 && <span className="ml-1 px-1.5 py-0.5 bg-[#f5543a] text-white text-[10px] font-bold rounded-full">{activeCount}</span>}
          </span>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors">
            <X size={15} />
          </button>
        </div>

        {/* Accordion sections */}
        <div className="flex-1 overflow-y-auto">
          {SECTIONS.map(({ key, label }) => (
            <div key={key} className="border-b border-[#e2e8f0]">
              <button
                onClick={() => toggleSection(key)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-[#00233a] hover:bg-[#f0f4f8] transition-colors"
              >
                {label}
                <ChevronDown size={14} className={cn('text-[#5a6b7b] transition-transform', open.includes(key) && 'rotate-180')} />
              </button>

              {open.includes(key) && (
                <div className="px-4 pb-4">
                  {key === 'dateRange' && (
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-xs text-[#5a6b7b] mb-1">From</label>
                        <input
                          type="date"
                          value={dateFrom}
                          onChange={e => setDateFrom(e.target.value)}
                          className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-xs text-[#00233a] bg-white outline-none focus:border-[#00233a]"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-[#5a6b7b] mb-1">To</label>
                        <input
                          type="date"
                          value={dateTo}
                          onChange={e => setDateTo(e.target.value)}
                          className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-xs text-[#00233a] bg-white outline-none focus:border-[#00233a]"
                        />
                      </div>
                    </div>
                  )}

                  {key === 'deedType' && (
                    <div className="flex flex-col gap-2">
                      {DEED_TYPES.map(dt => (
                        <label key={dt} className="flex items-center gap-2.5 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={deedTypes.includes(dt)}
                            onChange={() => toggleCheck(deedTypes, setDeedTypes, dt)}
                            className="w-4 h-4 rounded border-[#cbd5e1] text-[#00233a] accent-[#00233a] cursor-pointer"
                          />
                          <span className="text-sm text-[#00233a] group-hover:text-[#00233a]">{dt}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {key === 'status' && (
                    <div className="flex flex-col gap-2">
                      {['Complete', 'Processing', 'Failed'].map(s => (
                        <label key={s} className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="radio"
                            name="status"
                            value={s}
                            checked={status === s}
                            onChange={() => setStatus(s)}
                            className="w-4 h-4 accent-[#00233a] cursor-pointer"
                          />
                          <span className="text-sm text-[#00233a]">{s}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {key === 'county' && (
                    <div className="flex flex-col gap-2">
                      {COUNTIES.map(c => (
                        <label key={c} className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={counties.includes(c)}
                            onChange={() => toggleCheck(counties, setCounties, c)}
                            className="w-4 h-4 rounded border-[#cbd5e1] accent-[#00233a] cursor-pointer"
                          />
                          <span className="text-sm text-[#00233a]">{c}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {key === 'district' && (
                    <div className="flex flex-wrap gap-2">
                      {DISTRICTS.map(d => (
                        <label key={d} className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={districts.includes(d)}
                            onChange={() => toggleCheck(districts, setDistricts, d)}
                            className="w-4 h-4 rounded border-[#cbd5e1] accent-[#00233a] cursor-pointer"
                          />
                          <span className="text-sm text-[#00233a]">{d}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {key === 'plss' && (
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-xs text-[#5a6b7b] mb-1">Section</label>
                        <input
                          type="text"
                          value={section}
                          onChange={e => setSection(e.target.value)}
                          placeholder="e.g. 6"
                          className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-xs text-[#00233a] bg-white outline-none focus:border-[#00233a]"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-[#5a6b7b] mb-1">Township</label>
                        <input
                          type="text"
                          value={township}
                          onChange={e => setTownship(e.target.value)}
                          placeholder="e.g. 5N"
                          className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-xs text-[#00233a] bg-white outline-none focus:border-[#00233a]"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-[#5a6b7b] mb-1">Range</label>
                        <input
                          type="text"
                          value={range}
                          onChange={e => setRange(e.target.value)}
                          placeholder="e.g. 12W"
                          className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-xs text-[#00233a] bg-white outline-none focus:border-[#00233a]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[#e2e8f0] bg-white flex-shrink-0 gap-2">
          <button
            onClick={handleClear}
            className="text-xs font-semibold text-[#5a6b7b] hover:text-[#00233a] transition-colors"
          >
            Clear Filters
          </button>
          <button
            onClick={handleApply}
            className="flex-1 max-w-[120px] h-8 bg-[#00233a] text-white text-xs font-semibold rounded-lg hover:bg-[#00233a]/90 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Backdrop */}
      <div className="flex-1 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
    </div>
  )
}
