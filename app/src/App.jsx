import { useState } from 'react'
import {
  MessageSquare,
  Upload,
  FolderOpen,
  Search,
  ChevronDown,
  MoreHorizontal,
  Layers,
  Ruler,
  Download,
  MousePointer2,
  Clock,
  Pin,
  Plus,
  Minus,
  PenLine,
  PanelLeftOpen,
  Map,
  AlignJustify,
  Users,
  FolderPlus,
} from 'lucide-react'
import { cn } from './lib/utils'
import ChatPanel from './components/ChatPanel'
import MapView from './components/MapView'
import PropertyPanel from './components/PropertyPanel'
import ChatSlideout from './components/ChatSlideout'
import ImportView from './components/ImportView'
import ImportHistorySlideout from './components/ImportHistorySlideout'
import ParcelListView from './components/ParcelListView'
import ProjectsView from './components/ProjectsView'
import ExplorerView from './components/ExplorerView'
import PinnedPropertiesPanel from './components/PinnedPropertiesPanel'
import GroupsDropdown from './components/GroupsDropdown'
import { explorerRows, GROUPS } from './data/mockData'

const NAV_ITEMS = [
  { id: 'chat',     icon: MessageSquare, label: 'Chat' },
  { id: 'explorer', icon: Search,        label: 'Explorer' },
  { id: 'upload',   icon: Upload,        label: 'Upload' },
  { id: 'projects', icon: FolderOpen,    label: 'Projects' },
]


function LeftRail({ activeNav, onNavChange, onChatClick, onUploadClick, isProcessing }) {
  return (
    <div className="flex flex-col items-center w-12 h-full bg-background border-r border-border flex-shrink-0 py-5 relative">
      {/* Nav icons */}
      <div className="flex flex-col items-center gap-1 z-10">
        {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
          const isActive = activeNav === id
          return (
            <button
              key={id}
              title={label}
              onClick={() => {
                if (id === 'chat' && onChatClick) {
                  onChatClick()
                } else if (id === 'upload' && onUploadClick) {
                  onUploadClick()
                } else {
                  onNavChange(id)
                }
              }}
              className={cn(
                'w-9 h-9 flex items-center justify-center rounded-lg transition-all',
                isActive
                  ? 'bg-border text-primary'
                  : 'text-[#5a6b7b] hover:bg-muted hover:text-primary'
              )}
            >
              <div className="relative">
                <Icon size={18} />
                {id === 'upload' && isProcessing && (
                  <span
                    className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#16a3d6]"
                    style={{ animation: 'processingPulse 1s ease-in-out infinite' }}
                  />
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Vertical brand label + user avatar at bottom */}
      <div className="mt-auto flex flex-col items-center gap-3 z-10">
        {/* Two-tone horizontal label */}
        <div style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          <span className="font-semibold text-[13px] leading-none select-none">
            <span className="text-[#00233a]">Phase2</span><span className="text-[#16a3d6]">_Land</span>
          </span>
        </div>
        {/* User avatar */}
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
          <span className="text-primary text-xs font-semibold">JF</span>
        </div>
      </div>
    </div>
  )
}

const CHAT_JUMP_ITEMS = [
  { id: 'c0', label: 'New Chat', sub: 'Just now' },
  { id: 'c1', label: 'BIA Deed Search', sub: '5h ago' },
  { id: 'c2', label: 'Grantor lookup - Kimbell', sub: 'Yesterday' },
  { id: 'c3', label: 'Section 6 parcel query', sub: '2d ago' },
  { id: 'c4', label: 'Comanche County conveyances', sub: '4d ago' },
  { id: 'c5', label: 'US-62 corridor deed search', sub: '1w ago' },
]

const IMPORT_JUMP_ITEMS = [
  { id: 'i1', label: 'Comanche County Batch 4', sub: 'Processing · Just now', status: 'processing' },
  { id: 'i2', label: 'Comanche County Batch 3', sub: 'Complete · 2h ago · 124 parcels', status: 'complete' },
  { id: 'i3', label: 'US-62 Corridor Deeds', sub: 'Complete · 1d ago · 89 parcels', status: 'complete' },
  { id: 'i4', label: 'Fort Sill Adjacent', sub: 'Failed · 3d ago', status: 'failed' },
]

const PROJECT_JUMP_ITEMS = [
  { id: 'p1', label: 'US-62 Comanche Corridor', sub: 'Active · 3 chats' },
  { id: 'p2', label: 'Fort Sill Adjacent Acquisition', sub: 'Active · 1 chat' },
  { id: 'p3', label: 'Cache Road ROW Project', sub: 'Archived · 2 chats' },
  { id: 'p4', label: 'Statewide BIA Deed Review', sub: 'Active · 0 chats' },
]

function StatusDot({ status }) {
  const colors = { processing: 'bg-[#16a3d6]', complete: 'bg-green-500', failed: 'bg-red-500' }
  return (
    <span
      className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', colors[status] || 'bg-[#5a6b7b]')}
      style={status === 'processing' ? { animation: 'processingPulse 1s ease-in-out infinite' } : {}}
    />
  )
}

function TopBarDropdown({ items, onClose }) {
  return (
    <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-[#e2e8f0] rounded-xl shadow-xl z-50 py-1 overflow-hidden">
      {items.map((item) =>
        item.id === 'sep' ? (
          <div key="sep" className="my-1 border-t border-[#e2e8f0]" />
        ) : (
          <button
            key={item.id}
            onClick={onClose}
            className="w-full text-left px-3 py-2 hover:bg-[#f0f4f8] transition-colors flex items-start gap-2"
          >
            {item.status && <StatusDot status={item.status} className="mt-1.5" />}
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#00233a] truncate">{item.label}</div>
              <div className="text-[11px] text-[#5a6b7b] truncate">{item.sub}</div>
            </div>
          </button>
        )
      )}
    </div>
  )
}

function TopBar({ activeNav, onToggleRight, onOpenPinnedPanel, onOpenImportHistory, onNewProject, propertiesCount = 0, sourceDocsCount = 0, isProcessing, chatTitle, importTitle }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const isExplorer = activeNav === 'explorer'

  const title = activeNav === 'upload' ? importTitle
    : activeNav === 'projects' ? 'Projects'
    : activeNav === 'explorer' ? 'Explorer'
    : chatTitle

  const jumpItems = activeNav === 'upload' ? IMPORT_JUMP_ITEMS
    : activeNav === 'projects' ? PROJECT_JUMP_ITEMS
    : activeNav === 'explorer' ? []
    : CHAT_JUMP_ITEMS

  return (
    <div className="h-12 flex items-center justify-between px-4 bg-white border-b border-border flex-shrink-0 relative">
      {/* Left: contextual title + dropdown */}
      <div className="relative">
        {isExplorer ? (
          <span className="font-semibold text-sm text-primary">{title}</span>
        ) : (
          <button
            onClick={() => setDropdownOpen(v => !v)}
            className="flex items-center gap-1.5 text-primary font-semibold text-sm hover:opacity-70 transition-opacity"
          >
            {title}
            <ChevronDown size={15} className={cn('text-muted-foreground transition-transform', dropdownOpen && 'rotate-180')} />
          </button>
        )}
        {dropdownOpen && !isExplorer && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
            <TopBarDropdown items={jumpItems} onClose={() => setDropdownOpen(false)} />
          </>
        )}
      </div>

      {/* Right: contextual actions */}
      <div className="flex items-center gap-2">
        {/* Chat section */}
        {activeNav === 'chat' && (
          <>
            <button
              onClick={onOpenPinnedPanel}
              className="flex items-center gap-1.5 h-9 px-3 rounded-md bg-muted text-xs font-semibold text-[#00233a] hover:bg-border transition-colors"
            >
              <Pin size={13} />
              Properties ({propertiesCount})
            </button>
            <button className="flex items-center gap-1.5 h-9 px-3 rounded-md bg-muted text-xs font-semibold text-[#00233a] hover:bg-border transition-colors">
              <Pin size={13} />
              Source Docs ({sourceDocsCount})
            </button>
            <button className="h-9 w-9 flex items-center justify-center rounded-md bg-muted text-[#00233a] hover:bg-border transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </>
        )}

        {/* Upload section */}
        {activeNav === 'upload' && (
          <>
            <div className="flex items-center gap-1.5 h-9 px-3 rounded-md bg-muted text-xs font-semibold text-[#00233a]">
              {isProcessing ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16a3d6]" style={{ animation: 'processingPulse 1s ease-in-out infinite' }} />
                  Processing...
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Complete
                </>
              )}
            </div>
            <button
              onClick={onOpenImportHistory}
              className="flex items-center gap-1.5 h-9 px-3 rounded-md bg-muted text-xs font-semibold text-[#00233a] hover:bg-border transition-colors"
            >
              <Clock size={13} />
              Import History
            </button>
            <button className="h-9 w-9 flex items-center justify-center rounded-md bg-muted text-[#00233a] hover:bg-border transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </>
        )}

        {/* Projects section */}
        {activeNav === 'projects' && (
          <>
            <button
              onClick={onNewProject}
              className="flex items-center gap-1.5 h-9 px-3 rounded-md bg-[#00233a] text-white text-xs font-semibold hover:bg-[#00233a]/90 transition-colors"
            >
              <Plus size={13} />
              New Project
            </button>
            <button className="h-9 w-9 flex items-center justify-center rounded-md bg-muted text-[#00233a] hover:bg-border transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function ToolBtn({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap',
        active ? 'bg-[#00233a] text-white' : 'text-[#5a6b7b] hover:bg-[#f0f4f8] hover:text-[#00233a]'
      )}
    >
      <Icon size={13} />
      {label}
      {badge > 0 && (
        <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none', active ? 'bg-white text-[#00233a]' : 'bg-[#00233a] text-white')}>
          {badge}
        </span>
      )}
    </button>
  )
}

function Pill({ children }) {
  return (
    <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-md flex items-center px-1.5 py-1.5 gap-0.5">
      {children}
    </div>
  )
}

function MapToolbar({ mapMode, onMapModeChange, activeTools, onToolToggle, chatCollapsed, onShowChat }) {
  const [showGroups, setShowGroups] = useState(false)
  const [selectedGroupIds, setSelectedGroupIds] = useState([])

  const handleGroupToggle = (group) => {
    setSelectedGroupIds(prev =>
      prev.includes(group.id) ? prev.filter(id => id !== group.id) : [...prev, group.id]
    )
  }

  return (
    <div className="absolute top-3 left-3 z-10 flex items-center gap-2 flex-wrap">

      {/* Chat restore pill — only when collapsed */}
      {chatCollapsed && (
        <Pill>
          <button
            onClick={onShowChat}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#00233a] text-white text-xs font-semibold hover:bg-[#00233a]/90 transition-colors"
          >
            <PanelLeftOpen size={13} />
            Chat
          </button>
        </Pill>
      )}

      {/* Pill 1: Map/List · Layers · Groups · Timeline */}
      <Pill>
        <div className="flex items-center bg-[#f0f4f8] rounded-lg p-0.5 mr-0.5">
          {[{ mode: 'map', Icon: Map, label: 'Map' }, { mode: 'list', Icon: AlignJustify, label: 'List' }].map(({ mode, Icon, label }) => (
            <button
              key={mode}
              onClick={() => onMapModeChange(mode)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-all',
                mapMode === mode ? 'bg-white shadow-sm text-[#00233a]' : 'text-[#5a6b7b] hover:text-[#00233a]'
              )}
            >
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>
        <div className="w-px h-5 bg-[#e2e8f0] mx-0.5" />
        <ToolBtn icon={Layers} label="Layers" active={false} onClick={() => {}} />
        <div className="relative">
          <ToolBtn
            icon={Users}
            label="Groups"
            active={selectedGroupIds.length > 0 || showGroups}
            badge={selectedGroupIds.length}
            onClick={() => setShowGroups(v => !v)}
          />
          {showGroups && (
            <GroupsDropdown
              selectedGroupIds={selectedGroupIds}
              onToggle={handleGroupToggle}
              onClose={() => setShowGroups(false)}
            />
          )}
        </div>
      </Pill>

      {/* Pill 2: Timeline · Select | Distance · Area | Export */}
      <Pill>
        <ToolBtn icon={Clock}        label="Timeline" active={activeTools.includes('timeline')} onClick={() => onToolToggle('timeline')} />
        <ToolBtn icon={MousePointer2} label="Select"  active={activeTools.includes('select')}   onClick={() => onToolToggle('select')} />
        <div className="w-px h-5 bg-[#e2e8f0] mx-0.5" />
        <ToolBtn icon={Ruler}    label="Distance" active={activeTools.includes('distance')} onClick={() => onToolToggle('distance')} />
        <ToolBtn icon={PenLine}  label="Area"     active={activeTools.includes('area')}     onClick={() => onToolToggle('area')} />
        <div className="w-px h-5 bg-[#e2e8f0] mx-0.5" />
        <ToolBtn icon={Download} label="Export"   active={activeTools.includes('export')}   onClick={() => onToolToggle('export')} />
      </Pill>
    </div>
  )
}

export default function App() {
  const [activeNav, setActiveNav] = useState('chat')
  const [mapMode, setMapMode] = useState('map')
  const [activeTools, setActiveTools] = useState([])
  const [showRightPanel, setShowRightPanel] = useState(false)
  const [showPinnedPanel, setShowPinnedPanel] = useState(false)
  const [pinnedPanelRow, setPinnedPanelRow] = useState(null)
  const [selectedParcelId, setSelectedParcelId] = useState(null)
  const [showChatSlideout, setShowChatSlideout] = useState(false)
  const [chatCollapsed, setChatCollapsed] = useState(false)
  const [activeChatTitle, setActiveChatTitle] = useState('New Chat')
  const [activeImportTitle, setActiveImportTitle] = useState('Comanche County Batch 4')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showImportHistory, setShowImportHistory] = useState(false)

  const pinnedRows = explorerRows.filter(r => r.pinned)

  const handleToolToggle = (toolId) => {
    setActiveTools((prev) =>
      prev.includes(toolId) ? prev.filter((t) => t !== toolId) : [...prev, toolId]
    )
  }

  return (
    <div className="flex w-screen h-screen overflow-hidden font-sans">
      {/* Left Icon Rail */}
      <LeftRail
        activeNav={activeNav}
        onNavChange={setActiveNav}
        onChatClick={() => setShowChatSlideout(true)}
        onUploadClick={() => setShowImportHistory(true)}
        isProcessing={isProcessing}
      />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Bar */}
        <TopBar
          activeNav={activeNav}
          onToggleRight={() => setShowRightPanel((v) => !v)}
          onOpenPinnedPanel={() => setShowPinnedPanel(true)}
          onOpenImportHistory={() => setShowImportHistory(true)}
          onNewProject={() => {}}
          propertiesCount={pinnedRows.length}
          isProcessing={isProcessing}
          chatTitle={activeChatTitle}
          importTitle={activeImportTitle}
        />

        {/* Content row */}
        <div className="flex flex-1 min-h-0">
          {activeNav === 'explorer' ? (
            <ExplorerView />
          ) : activeNav === 'projects' ? (
            <ProjectsView />
          ) : activeNav === 'upload' ? (
            <ImportView
              onExplore={() => { setActiveNav('chat'); setIsProcessing(false) }}
              onShowHistory={() => setShowImportHistory(true)}
              onProcessingStart={() => setIsProcessing(true)}
              onProcessingEnd={() => setIsProcessing(false)}
            />
          ) : (
            <>
              {/* Left Panel — Chat (collapsible) */}
              <div
                className="flex-shrink-0 bg-white border-r border-border flex flex-col min-h-0 overflow-hidden"
                style={{ width: chatCollapsed ? 0 : 380, transition: 'width 300ms ease' }}
              >
                <div style={{ width: 380, minWidth: 380 }} className="flex flex-col h-full">
                  <ChatPanel
                    title={activeChatTitle}
                    onCollapse={() => setChatCollapsed(true)}
                    onParcelHighlight={(id) => setSelectedParcelId(id)}
                    onOpenPropertyPanel={() => setShowRightPanel(true)}
                  />
                </div>
              </div>

              {/* Center: Map or List + overlaid Property Panel */}
              <div className="flex-1 relative overflow-hidden flex flex-col">
                <MapToolbar
                  mapMode={mapMode}
                  onMapModeChange={setMapMode}
                  activeTools={activeTools}
                  onToolToggle={handleToolToggle}
                  chatCollapsed={chatCollapsed}
                  onShowChat={() => setChatCollapsed(false)}
                />
                {mapMode === 'list' ? (
                  <div className="flex-1 overflow-hidden flex flex-col pt-[52px]">
                    <ParcelListView
                      onRowClick={(row) => {
                        setPinnedPanelRow(row)
                        setShowPinnedPanel(true)
                      }}
                    />
                  </div>
                ) : (
                  <MapView
                    selectedParcelId={selectedParcelId}
                    onParcelClick={(props, id) => {
                      setSelectedParcelId(id)
                      setPinnedPanelRow(null)
                      setShowPinnedPanel(true)
                    }}
                  />
                )}

                {/* Zoom controls — only show in map mode */}
                {mapMode === 'map' && (
                  <div className="absolute bottom-4 right-4 flex flex-col gap-1 z-10">
                    <button className="w-8 h-8 bg-white border border-border rounded-lg shadow-sm flex items-center justify-center text-primary hover:bg-muted transition-colors">
                      <Plus size={16} />
                    </button>
                    <button className="w-8 h-8 bg-white border border-border rounded-lg shadow-sm flex items-center justify-center text-primary hover:bg-muted transition-colors">
                      <Minus size={16} />
                    </button>
                  </div>
                )}

                {/* Property Panel overlay */}
                {showRightPanel && (
                  <PropertyPanel onClose={() => setShowRightPanel(false)} />
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Chat Slideout — top-level overlay */}
      {showChatSlideout && (
        <ChatSlideout
          onClose={() => setShowChatSlideout(false)}
          onSelect={(chat) => setActiveChatTitle(chat.title)}
          onNavigate={() => setActiveNav('chat')}
        />
      )}

      {/* Import History Slideout — top-level overlay */}
      {showImportHistory && (
        <ImportHistorySlideout
          onClose={() => setShowImportHistory(false)}
          onNewImport={() => { setShowImportHistory(false); setActiveNav('upload') }}
          onSelect={(item) => setActiveImportTitle(item.label)}
        />
      )}

      {/* Pinned Properties Panel — top-level overlay */}
      {showPinnedPanel && (
        <PinnedPropertiesPanel
          rows={explorerRows}
          initialRow={pinnedPanelRow}
          onClose={() => { setShowPinnedPanel(false); setPinnedPanelRow(null) }}
        />
      )}
    </div>
  )
}
