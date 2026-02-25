'use client'

import { useState, useEffect } from 'react'
import { X, Info, RefreshCw, ImageIcon } from 'lucide-react'

interface AddClassModalProps {
  isOpen: boolean
  onClose: () => void
}

const classColors = ['#352703', '#1e3a5f', '#2e1f3d', '#1e3e28', '#3d1e2e', '#6366f1', '#10b981', '#f59e0b', '#ef4444']

export function AddClassModal({ isOpen, onClose }: AddClassModalProps) {
  const [showInfoBanner, setShowInfoBanner] = useState(true)
  const [color, setColor] = useState('#352703')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const generateRandomColor = () => {
    const randomColor = classColors[Math.floor(Math.random() * classColors.length)]
    setColor(randomColor)
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[1001]" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-class-title"
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[500px] max-h-[85vh] bg-brand-pale-cream rounded-2xl shadow-lg z-[1002] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <span id="add-class-title" className="text-lg font-semibold text-foreground">New class</span>
          <button
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none text-muted-foreground cursor-pointer transition-all hover:bg-secondary hover:text-foreground"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-4 overflow-y-auto">
          {showInfoBanner && (
            <div className="flex gap-3 p-4 bg-learning-blue/10 rounded-xl mb-4 relative">
              <Info className="size-5 text-learning-blue flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="text-sm font-semibold text-learning-blue mb-1">What&apos;s a class?</div>
                <div className="text-[13px] text-learning-blue/90 leading-relaxed">
                  A class can be your class, department, or extracurricular club. With classes, you can more easily organize your activities in Flint.
                </div>
                <button className="mt-2 px-3 py-1.5 bg-card border-none rounded-lg text-xs font-medium text-learning-blue cursor-pointer transition-all hover:bg-white/90">
                  Learn more
                </button>
              </div>
              <button
                className="absolute top-3 right-3 w-6 h-6 rounded flex items-center justify-center bg-transparent border-none text-learning-blue cursor-pointer transition-all hover:bg-black/10"
                onClick={() => setShowInfoBanner(false)}
                aria-label="Dismiss info banner"
              >
                <X className="size-4" />
              </button>
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="class-name" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
              Name <span className="text-primary">*</span>
            </label>
            <input
              id="class-name"
              type="text"
              className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
              placeholder='E.g., "U.S. History I"'
              autoFocus
            />
          </div>

          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground mb-1.5">Logo</label>
              <div className="w-full h-20 border border-dashed border-muted-foreground rounded-xl flex items-center justify-center text-muted-foreground cursor-pointer transition-all hover:border-foreground hover:bg-secondary">
                <ImageIcon className="size-6" />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground mb-1.5">Color</label>
              <div className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg h-20">
                <div className="w-8 h-8 rounded-lg flex-shrink-0" style={{ background: color }} />
                <span className="flex-1 text-[13px] text-muted-foreground font-mono">{color}</span>
                <button
                  className="w-7 h-7 rounded flex items-center justify-center bg-transparent border-none text-muted-foreground cursor-pointer transition-all hover:bg-secondary hover:text-foreground"
                  onClick={generateRandomColor}
                  aria-label="Randomize color"
                >
                  <RefreshCw className="size-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="class-description" className="block text-sm font-medium text-foreground mb-1.5">Description</label>
            <textarea
              id="class-description"
              className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground min-h-[80px] resize-y font-[inherit]"
              placeholder="Describe your class..."
            />
          </div>

          <div className="mb-4">
            <label htmlFor="class-goals" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
              Learning goals and background
              <span className="px-1.5 py-0.5 bg-learning-purple/20 text-learning-purple text-[11px] font-semibold rounded uppercase">
                Experimental
              </span>
            </label>
            <p className="text-[13px] text-muted-foreground leading-relaxed mb-2">
              Help Sparky understand the context of this class by sharing the grade level, subject, and key learning goals.
            </p>
            <div className="relative">
              <textarea
                id="class-goals"
                className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground min-h-[100px] resize-y font-[inherit]"
                placeholder='E.g., "This is a 5th grade math class focused on building problem-solving skills and supporting students with different learning styles."'
                maxLength={1000}
              />
              <span className="absolute bottom-2 right-3 text-[11px] text-muted-foreground">0 / 1000 characters</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-sm font-semibold text-foreground mb-1">Moderation settings</div>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              Configure content moderation settings to help maintain a safe learning environment.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border flex-shrink-0">
          <button
            className="px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer bg-card text-muted-foreground border border-border transition-all hover:bg-secondary hover:border-muted-foreground"
            onClick={onClose}
          >
            Cancel
          </button>
          <button className="px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer border-none bg-primary text-primary-foreground transition-all hover:bg-primary/90">
            Create class
          </button>
        </div>
      </div>
    </>
  )
}
