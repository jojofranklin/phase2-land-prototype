import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Mic, Send, Sparkles, ChevronDown, PanelLeftClose, Zap } from 'lucide-react'
import { cn } from '../lib/utils'
import { querySuggestions, mockChatConversation } from '../data/mockData'

const SAVED_ACTIONS = [
  { id: 'a1', label: 'Find all ROW deeds in this area' },
  { id: 'a2', label: 'List all grantors for this job' },
  { id: 'a3', label: 'Generate chain of title report' },
  { id: 'a4', label: 'Show parcels by deed type' },
  { id: 'a5', label: 'Find adjacent parcels' },
  { id: 'a6', label: 'Compare instrument recording dates' },
  { id: 'a7', label: 'Export selected parcels to PDF' },
]


function ChatHeader({ title, onCollapse }) {
  const [actionsOpen, setActionsOpen] = useState(false)
  const btnRef = useRef(null)
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 })

  const openActions = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect()
      setDropdownPos({ top: rect.bottom + 4, left: rect.left })
    }
    setActionsOpen(true)
  }

  return (
    <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#e2e8f0] flex-shrink-0 bg-white">
      <span className="text-sm font-semibold text-[#00233a] truncate max-w-[140px]">{title}</span>
      <div className="flex items-center gap-1">
        {/* Actions dropdown */}
        <button
          ref={btnRef}
          onClick={actionsOpen ? () => setActionsOpen(false) : openActions}
          className={cn(
            'flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors',
            actionsOpen ? 'bg-[#f0f4f8] text-[#00233a]' : 'text-[#5a6b7b] hover:bg-[#f0f4f8] hover:text-[#00233a]'
          )}
        >
          <Zap size={12} />
          Actions
          <ChevronDown size={11} className={cn('transition-transform', actionsOpen && 'rotate-180')} />
        </button>

        {actionsOpen && createPortal(
          <>
            <div className="fixed inset-0 z-40" onClick={() => setActionsOpen(false)} />
            <div
              className="fixed z-50 w-64 bg-white border border-[#e2e8f0] rounded-xl shadow-xl py-1 overflow-hidden"
              style={{ top: dropdownPos.top, left: dropdownPos.left }}
            >
              <div className="px-3 py-1.5 border-b border-[#e2e8f0] mb-1">
                <span className="text-[10px] font-bold text-[#5a6b7b] uppercase tracking-widest">Saved Actions</span>
              </div>
              {SAVED_ACTIONS.map(action => (
                <button
                  key={action.id}
                  onClick={() => setActionsOpen(false)}
                  className="w-full text-left px-3 py-2 hover:bg-[#f0f4f8] transition-colors text-xs text-[#00233a]"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </>,
          document.body
        )}

        {/* Collapse button */}
        <button
          onClick={onCollapse}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#5a6b7b] hover:bg-[#f0f4f8] hover:text-[#00233a] transition-colors"
          title="Hide chat"
        >
          <PanelLeftClose size={15} />
        </button>
      </div>
    </div>
  )
}

function SuggestionCard({ suggestion, onClick }) {
  return (
    <button
      onClick={() => onClick(suggestion)}
      className="w-full text-left p-4 rounded-lg bg-[#f0f4f8] shadow-sm hover:shadow-md hover:bg-[#e8edf3] transition-all group"
    >
      <div className="font-semibold text-base text-[#00233a] mb-1">
        {suggestion.title}
      </div>
      <div className="text-sm text-[#00233a] leading-relaxed">
        {suggestion.subtitle}
      </div>
    </button>
  )
}

function UserMessage({ content }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] bg-[#f0f4f8] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm text-[#00233a] leading-relaxed">
        {content}
      </div>
    </div>
  )
}

function AssistantMessage({ message, onChipClick }) {
  return (
    <div className="flex gap-2">
      {/* Left accent border */}
      <div className="w-0.5 bg-[#f5543a] rounded-full flex-shrink-0 my-0.5" />
      <div className="flex-1 min-w-0">
        <div className="text-sm text-[#00233a] leading-relaxed whitespace-pre-line">
          {message.content}
          {message.link && (
            <div className="mt-1">
              <a
                href="#"
                className="text-[#16a3d6] underline text-sm font-medium hover:opacity-80"
                onClick={(e) => e.preventDefault()}
              >
                {message.link}
              </a>
            </div>
          )}
        </div>
        {/* Inline action chips — directly below response */}
        {message.chips && message.chips.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {message.chips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => onChipClick(chip)}
                className="px-3 py-1 rounded-full border border-border bg-white text-xs font-medium text-[#00233a] hover:bg-[#f0f4f8] hover:border-[#00233a]/30 transition-all"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ThinkingIndicator() {
  const stages = [
    'Searching deeds...',
    'Parsing legal descriptions...',
    'Drawing shapes...',
  ]
  const [stageIdx, setStageIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIdx((i) => (i + 1) % stages.length)
    }, 900)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex gap-2">
      <div className="w-0.5 bg-[#f5543a]/40 rounded-full flex-shrink-0 my-0.5" />
      <div className="flex items-center gap-2 py-1">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#5a6b7b]"
              style={{
                animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
        <span className="text-xs text-[#5a6b7b] transition-all">{stages[stageIdx]}</span>
      </div>
    </div>
  )
}

export default function ChatPanel({ onParcelHighlight, onOpenPropertyPanel, title = 'New Chat', onCollapse }) {
  const [chatState, setChatState] = useState('empty') // 'empty' | 'thinking' | 'active'
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, chatState])

  const handleSuggestionClick = (suggestion) => {
    setChatState('thinking')
    setMessages([])
    setTimeout(() => {
      setMessages(mockChatConversation)
      setChatState('active')
      onParcelHighlight('parcel-1')
    }, 1800)
  }

  const handleChipClick = (chip) => {
    if (chip.id === 'highlight') {
      onParcelHighlight('parcel-1')
    } else if (chip.id === 'attributes') {
      onOpenPropertyPanel()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    const newMsg = { id: `u${Date.now()}`, role: 'user', content: inputValue }
    setMessages((prev) => [...prev, newMsg])
    setInputValue('')
    setChatState('thinking')
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a${Date.now()}`,
          role: 'assistant',
          content: 'I found additional records matching your query. There are 3 parcels associated with this corridor in Comanche County.',
          chips: [{ id: 'highlight', label: 'Highlight all parcels' }],
        },
      ])
      setChatState('active')
    }, 1600)
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Panel header */}
      <ChatHeader title={title} onCollapse={onCollapse} />

      {/* Empty state */}
      {chatState === 'empty' && (
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={15} className="text-[#f5543a]" />
              <span className="text-xs font-semibold text-[#5a6b7b] uppercase tracking-wider">
                Suggestions
              </span>
            </div>
            <p className="text-xs text-[#5a6b7b]">
              Select a prompt to get started, or type your own below.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {querySuggestions.map((s) => (
              <SuggestionCard key={s.id} suggestion={s} onClick={handleSuggestionClick} />
            ))}
          </div>
        </div>
      )}

      {/* Thinking state */}
      {chatState === 'thinking' && (
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <UserMessage key={msg.id} content={msg.content} />
            ) : (
              <AssistantMessage key={msg.id} message={msg} onChipClick={handleChipClick} />
            )
          )}
          <ThinkingIndicator />
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Active chat state */}
      {chatState === 'active' && (
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <UserMessage key={msg.id} content={msg.content} />
            ) : (
              <AssistantMessage key={msg.id} message={msg} onChipClick={handleChipClick} />
            )
          )}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Chat input — always visible at bottom */}
      <div className="border-t border-[#e2e8f0] p-3">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="flex-1 flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-3 py-2.5">
            <button
              type="button"
              className="text-[#5a6b7b] hover:text-[#00233a] transition-colors flex-shrink-0"
            >
              <Mic size={16} />
            </button>
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
              placeholder="Type your message here..."
              rows={1}
              className="flex-1 bg-transparent text-sm text-[#00233a] placeholder-[#5a6b7b] resize-none outline-none leading-relaxed"
              style={{ minHeight: '20px', maxHeight: '80px' }}
            />
          </div>
          <button
            type="submit"
            className="h-10 w-10 flex-shrink-0 bg-[#00233a] hover:bg-[#00233a]/90 text-white rounded-xl flex items-center justify-center transition-colors"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  )
}
