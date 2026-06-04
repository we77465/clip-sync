'use client'
import { useState, useRef } from 'react'

export default function Home() {
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleCopy = async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for mobile
      if (textareaRef.current) {
        textareaRef.current.select()
        textareaRef.current.setSelectionRange(0, 99999)
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    }
  }

  const handleClear = () => {
    setText('')
    textareaRef.current?.focus()
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">

        <h1 className="text-2xl font-bold mb-1 text-center">📋 Clip Sync</h1>
        <p className="text-gray-400 text-sm text-center mb-6">
          電腦輸入 → 手機複製
        </p>

        <div className="relative">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="在這裡輸入任何文字..."
            className="w-full min-h-[300px] bg-gray-800 rounded-2xl p-5 text-base leading-relaxed outline-none focus:ring-2 focus:ring-blue-500 resize-y placeholder:text-gray-600"
            autoFocus
          />
          {text && (
            <span className="absolute bottom-3 right-4 text-gray-500 text-xs">
              {text.length} 字
            </span>
          )}
        </div>

        <div className="flex gap-3 mt-4">
          <button
            onClick={handleCopy}
            disabled={!text}
            className={`flex-1 py-4 rounded-2xl font-semibold text-lg transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed
              ${copied
                ? 'bg-green-600 scale-95'
                : 'bg-blue-600 hover:bg-blue-500 active:scale-95'
              }`}
          >
            {copied ? '✅ 已複製！' : '📋 複製全部'}
          </button>

          <button
            onClick={handleClear}
            disabled={!text}
            className="px-6 py-4 rounded-2xl bg-gray-700 hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            🗑️
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-4">
          無字串長度限制 · 不儲存任何資料
        </p>
      </div>
    </main>
  )
}
