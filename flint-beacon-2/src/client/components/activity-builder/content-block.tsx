'use client'

import {
  IconFileText,
  IconCode,
  IconPencil,
  IconMathFunction,
  IconX,
} from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import type { ContentBlock } from '@/common/types'

const typeConfig = {
  document: { icon: IconFileText, label: 'Document', color: 'text-ui-blue' },
  code: { icon: IconCode, label: 'Code', color: 'text-ui-orange' },
  whiteboard: { icon: IconPencil, label: 'Whiteboard', color: 'text-status-green' },
  equation: { icon: IconMathFunction, label: 'Equation', color: 'text-brand-brown' },
} as const

interface ContentBlockCardProps {
  block: ContentBlock
  onRemove?: (id: string) => void
}

export function ContentBlockCard({ block, onRemove }: ContentBlockCardProps) {
  const config = typeConfig[block.type]
  const Icon = config.icon

  return (
    <div className="bg-card border border-border rounded-xl p-3 group">
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <Icon className={cn('size-4 flex-shrink-0', config.color)} stroke={1.75} />
        <span className="text-sm font-medium text-foreground flex-1 truncate">{block.title}</span>
        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider bg-secondary px-1.5 py-0.5 rounded">
          {config.label}
        </span>
        {onRemove && (
          <button
            onClick={() => onRemove(block.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity bg-transparent border-none cursor-pointer p-0.5 text-muted-foreground hover:text-foreground"
          >
            <IconX className="size-3.5" stroke={1.75} />
          </button>
        )}
      </div>

      {/* Body — varies by type */}
      {block.type === 'document' && (
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {block.content}
        </p>
      )}

      {block.type === 'code' && (
        <div className="bg-secondary rounded-lg p-2.5 overflow-hidden">
          {block.language && (
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">
              {block.language}
            </span>
          )}
          <pre className="text-xs font-mono text-foreground whitespace-pre-wrap line-clamp-4 leading-relaxed">
            {block.content}
          </pre>
        </div>
      )}

      {block.type === 'equation' && (
        <div className="bg-secondary/50 rounded-lg px-4 py-3 text-center">
          <span className="text-sm font-mono text-foreground italic">{block.content}</span>
        </div>
      )}

      {block.type === 'whiteboard' && (
        <div className="bg-secondary/30 border border-dashed border-border rounded-lg h-20 flex items-center justify-center">
          <span className="text-xs text-muted-foreground">Interactive drawing area</span>
        </div>
      )}
    </div>
  )
}
