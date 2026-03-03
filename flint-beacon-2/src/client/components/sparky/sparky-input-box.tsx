'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import {
  Plus,
  Paperclip,
  Camera,
  Mic,
  ArrowUp,
  FileText,
  PenLine,
  Code,
  Link,
  Sigma,
  Upload,
  Search,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover'
import { AddContextMenu, ContextChip, type ContextItem } from '@/client/components/chat/add-context-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from '@/components/ui/tooltip'

interface ChatBoxProps {
  placeholder?: string
  onSubmit?: (value: string) => void
  showCamera?: boolean
  className?: string
  autoFocus?: boolean
  chips?: { label: string; onClick: () => void }[]
}

const plusMenuItems = [
  { icon: FileText, label: 'Document' },
  { icon: PenLine, label: 'Whiteboard' },
  { icon: Code, label: 'Code' },
  { icon: Link, label: 'Link' },
  { icon: Sigma, label: 'Equation' },
]

export function SparkyInputBox({
  placeholder = 'What would you like to work on today?',
  onSubmit,
  showCamera = true,
  className,
  autoFocus = false,
  chips,
}: ChatBoxProps) {
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef<HTMLDivElement>(null)
  const [plusOpen, setPlusOpen] = useState(false)
  const [contextItems, setContextItems] = useState<ContextItem[]>([])

  const handleContextSelect = (item: ContextItem) => {
    setContextItems((prev) => [...prev, item])
  }
  const handleContextRemove = (id: string) => {
    setContextItems((prev) => prev.filter((i) => i.id !== id))
  }
  const [attachOpen, setAttachOpen] = useState(false)
  const [cameraOpen, setCameraOpen] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const cameraStreamRef = useRef<MediaStream | null>(null)
  const [photoTaken, setPhotoTaken] = useState<string | null>(null)

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250)
    }
  }, [autoFocus])

  const handleSend = useCallback(() => {
    if (!inputValue.trim()) return
    onSubmit?.(inputValue.trim())
    setInputValue('')
    if (inputRef.current) inputRef.current.textContent = ''
  }, [inputValue, onSubmit])

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const text = el.textContent || ''
    setInputValue(text)
    if (!text.trim() && el.innerHTML !== '') el.innerHTML = ''
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      const chunks: BlobPart[] = []
      mediaRecorder.ondataavailable = (e) => { chunks.push(e.data) }
      mediaRecorder.onstop = () => {
        const simulatedText = 'Transcribed voice message would appear here...'
        setInputValue((prev) => prev + simulatedText)
        if (inputRef.current) inputRef.current.textContent = (inputRef.current.textContent || '') + simulatedText
        stream.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
      mediaRecorder.start()
      setIsRecording(true)
    } catch {
      console.warn('Microphone access denied')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') mediaRecorderRef.current.stop()
    setIsRecording(false)
  }

  const toggleRecording = () => { isRecording ? stopRecording() : startRecording() }

  const startCamera = async () => {
    setCameraOpen(true)
    setPhotoTaken(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      cameraStreamRef.current = stream
      setTimeout(() => { if (videoRef.current) videoRef.current.srcObject = stream }, 200)
    } catch { console.warn('Camera access denied') }
  }

  const stopCamera = () => {
    cameraStreamRef.current?.getTracks().forEach((t) => t.stop())
    cameraStreamRef.current = null
    setCameraOpen(false)
    setPhotoTaken(null)
  }

  const takePhoto = () => {
    if (!videoRef.current) return
    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current.videoWidth || 640
    canvas.height = videoRef.current.videoHeight || 480
    const ctx = canvas.getContext('2d')
    if (ctx) { ctx.drawImage(videoRef.current, 0, 0); setPhotoTaken(canvas.toDataURL('image/png')) }
  }

  const hasInput = inputValue.trim().length > 0
  const utilBtn = 'w-[34px] h-[34px] rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-secondary hover:text-foreground'

  return (
    <TooltipProvider>
      <div className={cn('chatbox-container rounded-xl border border-border overflow-hidden bg-card', className)}>
        {chips && chips.length > 0 && (
          <div className="flex flex-wrap gap-2 px-4 pt-3">
            {chips.map((chip) => (
              <button key={chip.label} onClick={chip.onClick} className="px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-secondary/50 text-foreground cursor-pointer transition-all hover:bg-secondary hover:border-muted-foreground">
                {chip.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5 px-4 pt-2 pb-0">
          <AddContextMenu selected={contextItems} onSelect={handleContextSelect} onRemove={handleContextRemove} />
          {contextItems.map((item) => (
            <ContextChip key={item.id} item={item} onRemove={handleContextRemove} />
          ))}
        </div>

        <div ref={inputRef} className="chatbox-input px-4 py-3 min-h-[40px] text-base leading-relaxed outline-none bg-card" contentEditable role="textbox" aria-label={placeholder} aria-multiline="true" data-placeholder={placeholder} onInput={handleInput} onKeyDown={handleKeyDown} />

        <div className="flex justify-between items-center px-3 pt-2 pb-3 bg-card">
          <div className={cn('flex gap-0.5', isRecording && 'invisible')}>
            <Popover open={plusOpen} onOpenChange={setPlusOpen}>
              <PopoverTrigger asChild>
                <button className={utilBtn} aria-label="Insert content"><Plus className="size-[18px]" /></button>
              </PopoverTrigger>
              <PopoverContent side="top" align="start" sideOffset={8} className="w-48 p-1">
                {plusMenuItems.map((item) => (
                  <button key={item.label} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm text-foreground bg-transparent border-none cursor-pointer transition-colors hover:bg-secondary" onClick={() => setPlusOpen(false)}>
                    <item.icon className="size-4 text-muted-foreground" />{item.label}
                  </button>
                ))}
              </PopoverContent>
            </Popover>
            <button className={utilBtn} onClick={() => setAttachOpen(true)} aria-label="Attach file"><Paperclip className="size-[18px]" /></button>
            {showCamera && <button className={utilBtn} onClick={startCamera} aria-label="Take photo"><Camera className="size-[18px]" /></button>}
          </div>

          <div className="flex items-center gap-1">
            {isRecording && (
              <div className="flex items-center gap-1.5 mr-2">
                <span className="text-xs text-muted-foreground animate-pulse">Listening…</span>
                <div className="flex items-end gap-[3px] h-4">
                  <span className="w-[3px] bg-primary rounded-full animate-[barPulse_0.8s_ease-in-out_infinite]" style={{ height: '60%' }} />
                  <span className="w-[3px] bg-primary rounded-full animate-[barPulse_0.8s_ease-in-out_0.2s_infinite]" style={{ height: '100%' }} />
                  <span className="w-[3px] bg-primary rounded-full animate-[barPulse_0.8s_ease-in-out_0.4s_infinite]" style={{ height: '40%' }} />
                </div>
              </div>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <button className={cn(utilBtn, isRecording && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground rounded-full')} onClick={toggleRecording} aria-label={isRecording ? 'Stop recording' : 'Start voice recording'}>
                  <Mic className="size-[18px]" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>{isRecording ? 'Click to stop recording' : 'Speak a message aloud to Sparky'}</TooltipContent>
            </Tooltip>
            <button className={cn('w-[34px] h-[34px] rounded-full flex items-center justify-center border-none transition-all bg-primary text-primary-foreground', hasInput ? 'cursor-pointer hover:bg-primary/90' : 'opacity-50 pointer-events-none')} onClick={handleSend} disabled={!hasInput} aria-label="Send message">
              <ArrowUp className="size-[18px]" />
            </button>
          </div>
        </div>
      </div>

      <Dialog open={attachOpen} onOpenChange={setAttachOpen}>
        <DialogContent className="sm:max-w-[680px]">
          <DialogHeader>
            <DialogTitle>Add attachments</DialogTitle>
            <DialogDescription className="sr-only">Upload files or import from cloud storage</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button className="flex items-center gap-3 p-4 rounded-lg bg-learning-blue/30 border-none cursor-pointer transition-colors hover:bg-learning-blue/50 text-left">
              <Upload className="size-5 text-primary" /><span className="text-sm font-medium text-primary">Drag and drop file(s)</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg bg-learning-blue/30 border-none cursor-pointer transition-colors hover:bg-learning-blue/50 text-left">
              <svg className="size-5" viewBox="0 0 24 24" fill="none"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" fill="currentColor" className="text-primary" /></svg>
              <span className="text-sm font-medium text-primary">Google Drive</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg bg-learning-blue/30 border-none cursor-pointer transition-colors hover:bg-learning-blue/50 text-left">
              <svg className="size-5" viewBox="0 0 24 24" fill="none"><path d="M19 13a5 5 0 0 0-5-5h-4a5 5 0 0 0 0 10h4" stroke="currentColor" strokeWidth="2" className="text-primary" /></svg>
              <span className="text-sm font-medium text-primary">OneDrive</span>
            </button>
          </div>
          <div className="flex items-center justify-between gap-4 mt-2">
            <div className="flex items-center gap-2"><Paperclip className="size-4 text-muted-foreground" /><span className="text-sm font-medium text-foreground">All attachments</span></div>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <input type="text" placeholder="Search attachments" className="pl-8 pr-3 py-1.5 text-sm rounded-md border border-border bg-transparent outline-none focus:border-primary w-56" />
            </div>
          </div>
          <div className="border border-dashed border-border rounded-lg py-8 flex items-center justify-center mt-1">
            <span className="text-sm text-muted-foreground">No attachments yet.</span>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={cameraOpen} onOpenChange={(open) => { if (!open) stopCamera() }}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Take Photo</DialogTitle>
            <DialogDescription className="sr-only">Capture a photo using your camera</DialogDescription>
          </DialogHeader>
          <div className="relative w-full aspect-[4/3] bg-foreground/5 rounded-lg overflow-hidden">
            {!photoTaken ? (
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photoTaken} alt="Captured photo" className="w-full h-full object-cover" />
            )}
          </div>
          <div className="flex justify-center gap-3">
            {!photoTaken ? (
              <button onClick={takePhoto} className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium border-none cursor-pointer transition-colors hover:bg-primary/90">Take</button>
            ) : (
              <>
                <button onClick={() => setPhotoTaken(null)} className="px-6 py-2 rounded-lg bg-transparent border border-border text-foreground text-sm font-medium cursor-pointer transition-colors hover:bg-secondary">Retake</button>
                <button onClick={stopCamera} className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium border-none cursor-pointer transition-colors hover:bg-primary/90">Use Photo</button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  )
}
