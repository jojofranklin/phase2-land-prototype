import { useState } from 'react'
import { Plus, ArrowLeft, MessageSquare, Pin, Users, FileText, ChevronRight, MoreHorizontal } from 'lucide-react'
import { cn } from '../lib/utils'
import { mockProjects } from '../data/mockData'

const PROJECT_TABS = ['Chats', 'Pinned Docs', 'Members', 'Generated PDFs']

const MOCK_CHATS = [
  { id: 'c1', title: 'US-62 corridor deed search', updated: '2h ago' },
  { id: 'c2', title: 'Comanche County grantor analysis', updated: '1d ago' },
  { id: 'c3', title: 'BIA parcel flagging', updated: '3d ago' },
]

const MOCK_PINNED_DOCS = [
  { id: 'd1', name: 'DEED-15066-file0001_page_0001.jpg', pinned: '2h ago' },
  { id: 'd2', name: 'DEED-15067-file0001_page_0001.jpg', pinned: '1d ago' },
  { id: 'd3', name: 'DEED-15068-file0001_page_0001.jpg', pinned: '1d ago' },
]

const MOCK_MEMBERS = [
  { initials: 'JF', name: 'jojo Franklin', role: 'Owner', color: '#00233a' },
  { initials: 'RK', name: 'Robert Kimbell', role: 'Member', color: '#16a3d6' },
  { initials: 'MT', name: 'Megan Torres', role: 'Member', color: '#f5543a' },
]

const MOCK_PDFS = [
  { id: 'p1', name: 'US-62 Corridor Summary Report.pdf', generated: '1d ago' },
  { id: 'p2', name: 'Comanche County Chain of Title.pdf', generated: '3d ago' },
]

function MemberAvatar({ member, size = 'sm' }) {
  const sz = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm'
  return (
    <div
      className={cn('rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0', sz)}
      style={{ backgroundColor: member.color }}
      title={member.name || member.initials}
    >
      {member.initials}
    </div>
  )
}

function ProjectCard({ project, onClick }) {
  return (
    <button
      onClick={() => onClick(project)}
      className="w-full text-left bg-white border border-[#e2e8f0] rounded-xl p-5 hover:shadow-md hover:border-[#00233a]/20 transition-all group"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full',
              project.status === 'active'
                ? 'bg-green-50 text-green-700'
                : 'bg-[#f0f4f8] text-[#5a6b7b]'
            )}>
              {project.status}
            </span>
          </div>
          <h3 className="font-bold text-[#00233a] text-base leading-tight group-hover:text-[#00233a]">
            {project.name}
          </h3>
          <p className="text-xs text-[#5a6b7b] mt-1 leading-relaxed">{project.description}</p>
        </div>
        <ChevronRight size={16} className="text-[#e2e8f0] group-hover:text-[#5a6b7b] transition-colors flex-shrink-0 mt-1" />
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-4 text-xs text-[#5a6b7b] mb-4">
        <div className="flex items-center gap-1">
          <MessageSquare size={12} />
          {project.chatCount} {project.chatCount === 1 ? 'chat' : 'chats'}
        </div>
        <div className="flex items-center gap-1">
          <Pin size={12} />
          {project.pinnedDocCount} pinned
        </div>
        <div className="text-[#5a6b7b]">Updated {project.updatedAt}</div>
      </div>

      {/* Members */}
      <div className="flex items-center gap-1.5">
        {project.members.map(m => (
          <MemberAvatar key={m.initials} member={m} size="sm" />
        ))}
      </div>
    </button>
  )
}

function ProjectInner({ project, onBack }) {
  const [activeTab, setActiveTab] = useState('Chats')

  return (
    <div className="flex flex-col h-full">
      {/* Inner header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-[#e2e8f0] bg-white">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#f0f4f8] text-[#5a6b7b] transition-colors"
        >
          <ArrowLeft size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-[#00233a] text-lg">{project.name}</h2>
            <span className={cn(
              'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full',
              project.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-[#f0f4f8] text-[#5a6b7b]'
            )}>
              {project.status}
            </span>
          </div>
          <p className="text-xs text-[#5a6b7b]">{project.description}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {project.members.map(m => (
            <MemberAvatar key={m.initials} member={m} size="sm" />
          ))}
          <button className="w-7 h-7 flex items-center justify-center rounded-lg text-[#5a6b7b] hover:bg-[#f0f4f8] transition-colors ml-1">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#e2e8f0] bg-white px-6">
        {PROJECT_TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-3 text-sm font-semibold transition-colors',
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
      <div className="flex-1 overflow-y-auto p-6 bg-[#fafbfc]">
        {activeTab === 'Chats' && (
          <div className="flex flex-col gap-2 max-w-2xl">
            {MOCK_CHATS.map(chat => (
              <div key={chat.id} className="bg-white border border-[#e2e8f0] rounded-xl px-4 py-3 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer">
                <div className="flex items-center gap-3">
                  <MessageSquare size={15} className="text-[#5a6b7b]" />
                  <span className="text-sm font-medium text-[#00233a]">{chat.title}</span>
                </div>
                <span className="text-xs text-[#5a6b7b]">{chat.updated}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Pinned Docs' && (
          <div className="flex flex-col gap-2 max-w-2xl">
            {MOCK_PINNED_DOCS.map(doc => (
              <div key={doc.id} className="bg-white border border-[#e2e8f0] rounded-xl px-4 py-3 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer">
                <div className="flex items-center gap-3">
                  <Pin size={14} className="text-[#f5543a] fill-[#f5543a]" />
                  <span className="text-sm font-medium text-[#00233a]">{doc.name}</span>
                </div>
                <span className="text-xs text-[#5a6b7b]">Pinned {doc.pinned}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Members' && (
          <div className="flex flex-col gap-3 max-w-md">
            {MOCK_MEMBERS.map(member => (
              <div key={member.initials} className="bg-white border border-[#e2e8f0] rounded-xl px-4 py-3 flex items-center gap-3">
                <MemberAvatar member={member} size="lg" />
                <div>
                  <p className="text-sm font-semibold text-[#00233a]">{member.name}</p>
                  <p className="text-xs text-[#5a6b7b]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Generated PDFs' && (
          <div className="flex flex-col gap-2 max-w-2xl">
            {MOCK_PDFS.map(pdf => (
              <div key={pdf.id} className="bg-white border border-[#e2e8f0] rounded-xl px-4 py-3 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer">
                <div className="flex items-center gap-3">
                  <FileText size={15} className="text-[#5a6b7b]" />
                  <span className="text-sm font-medium text-[#00233a]">{pdf.name}</span>
                </div>
                <span className="text-xs text-[#5a6b7b]">Generated {pdf.generated}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProjectsView() {
  const [selectedProject, setSelectedProject] = useState(null)

  if (selectedProject) {
    return (
      <div className="flex flex-col flex-1 min-h-0 bg-[#fafbfc]">
        <ProjectInner project={selectedProject} onBack={() => setSelectedProject(null)} />
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#fafbfc] overflow-y-auto">

      {/* Grid */}
      <div className="p-8 grid grid-cols-2 gap-4 max-w-5xl">
        {mockProjects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={setSelectedProject}
          />
        ))}
      </div>
    </div>
  )
}
