import { useState } from 'react'
import { Mic, Send, AlertTriangle, CheckCircle2, X } from 'lucide-react'
import { cn } from '../lib/utils'

const REVIEW_MESSAGES = [
  {
    id: 'a1',
    role: 'assistant',
    content: "Your data has been processed and is ready to review. I've drawn 124 parcels across Comanche County — take a look and let me know if everything looks correct.\n\nHere's a quick summary of what was imported:",
    summary: {
      items: [
        { label: '124 parcels processed' },
        { label: '47 source documents indexed' },
        { label: '3 BIA deed parcels flagged for review', flagged: true },
        { label: 'Date range: 1927 – 1998' },
        { label: 'County: Comanche' },
      ],
    },
    chips: [
      { id: 'flagged', label: 'Show me the flagged parcels' },
      { id: 'all', label: 'View all parcels' },
      { id: 'docs', label: 'Show source documents' },
    ],
  },
]

function AssistantMessage({ message, onChipClick }) {
  return (
    <div className="flex gap-2">
      <div className="w-0.5 bg-[#f5543a] rounded-full flex-shrink-0 my-0.5" />
      <div className="flex-1 min-w-0">
        <div className="text-sm text-[#00233a] leading-relaxed whitespace-pre-line">
          {message.content}
        </div>
        {/* Summary block */}
        {message.summary && (
          <div className="mt-3 bg-[#f0f4f8] rounded-lg p-3 flex flex-col gap-1.5">
            {message.summary.items.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                {item.flagged ? (
                  <AlertTriangle size={12} className="text-amber-500 shrink-0" />
                ) : (
                  <span className="w-1 h-1 rounded-full bg-[#5a6b7b] shrink-0 mt-0.5" />
                )}
                <span className={cn(
                  'text-xs',
                  item.flagged ? 'text-amber-700 font-medium' : 'text-[#00233a]'
                )}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
        {/* Action chips */}
        {message.chips && message.chips.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {message.chips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => onChipClick(chip)}
                className="px-3 py-1 rounded-full border border-[#e2e8f0] bg-white text-xs font-medium text-[#00233a] hover:bg-[#f0f4f8] hover:border-[#00233a]/30 transition-all"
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

function UserMessage({ content }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] bg-[#f0f4f8] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm text-[#00233a] leading-relaxed">
        {content}
      </div>
    </div>
  )
}

function StagedBanner({ onPublish, onDiscard }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 border-b border-amber-200 flex-shrink-0">
      <div className="w-0.5 h-8 bg-amber-400 rounded-full flex-shrink-0" />
      <AlertTriangle size={13} className="text-amber-500 shrink-0" />
      <span className="text-xs text-amber-800 font-medium flex-1 min-w-0">
        Staged data — not yet published
      </span>
      <button
        onClick={onPublish}
        className="px-2.5 py-1 rounded-md bg-amber-500 text-white text-[11px] font-semibold hover:bg-amber-600 transition-colors whitespace-nowrap flex-shrink-0"
      >
        Looks good — Publish
      </button>
      <button
        onClick={onDiscard}
        className="text-[11px] text-amber-600 hover:text-red-600 font-medium transition-colors flex-shrink-0"
      >
        Discard
      </button>
    </div>
  )
}

export default function ReviewChatPanel({ onPublish, onDiscard }) {
  const [messages, setMessages] = useState(REVIEW_MESSAGES)
  const [inputValue, setInputValue] = useState('')
  const [bannerVisible, setBannerVisible] = useState(true)

  const handleChipClick = (chip) => {
    // Add a user message + mock response
    const userMsg = { id: `u${Date.now()}`, role: 'user', content: chip.label }
    const responseMap = {
      flagged: 'I\'ve highlighted the 3 BIA deed parcels flagged for review on the map. These parcels have incomplete legal descriptions that may need manual verification.',
      all: 'Showing all 124 parcels on the map. The parcels span the US-62 corridor through Comanche County.',
      docs: 'Opening the source documents panel. 47 documents are indexed, including deeds, conveyances, and easements from 1927–1998.',
    }
    const assistantMsg = {
      id: `a${Date.now()}`,
      role: 'assistant',
      content: responseMap[chip.id] || 'Here\'s what I found.',
      chips: [],
    }
    setMessages(prev => [...prev, userMsg, assistantMsg])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    const userMsg = { id: `u${Date.now()}`, role: 'user', content: inputValue }
    const assistantMsg = {
      id: `a${Date.now()}`,
      role: 'assistant',
      content: 'I\'m reviewing the staged data for your query. The imported parcels in Comanche County match the parameters you described.',
      chips: [],
    }
    setMessages(prev => [...prev, userMsg, assistantMsg])
    setInputValue('')
  }

  const handlePublish = () => {
    setBannerVisible(false)
    onPublish?.()
  }

  const handleDiscard = () => {
    setBannerVisible(false)
    onDiscard?.()
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Staged banner — pinned below panel header, above messages */}
      {bannerVisible && (
        <StagedBanner onPublish={handlePublish} onDiscard={handleDiscard} />
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg) =>
          msg.role === 'user' ? (
            <UserMessage key={msg.id} content={msg.content} />
          ) : (
            <AssistantMessage key={msg.id} message={msg} onChipClick={handleChipClick} />
          )
        )}
      </div>

      {/* Input */}
      <div className="border-t border-[#e2e8f0] p-3">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="flex-1 flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-3 py-2.5">
            <button type="button" className="text-[#5a6b7b] hover:text-[#00233a] transition-colors flex-shrink-0">
              <Mic size={16} />
            </button>
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(e) } }}
              placeholder="Ask about this import..."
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
