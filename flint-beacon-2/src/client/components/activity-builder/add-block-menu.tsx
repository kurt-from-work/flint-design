'use client'

import {
  IconPlus,
  IconFileText,
  IconCode,
  IconPencil,
  IconMathFunction,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { ContentBlock } from '@/common/types'

const blockTypes: { type: ContentBlock['type']; label: string; icon: typeof IconFileText; desc: string }[] = [
  { type: 'document', label: 'Document', icon: IconFileText, desc: 'Rich text content' },
  { type: 'code', label: 'Code', icon: IconCode, desc: 'Code snippet with syntax highlighting' },
  { type: 'whiteboard', label: 'Whiteboard', icon: IconPencil, desc: 'Interactive drawing area' },
  { type: 'equation', label: 'Equation', icon: IconMathFunction, desc: 'Math equation or formula' },
]

interface AddBlockMenuProps {
  onAdd: (type: ContentBlock['type']) => void
}

export function AddBlockMenu({ onAdd }: AddBlockMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5">
          <IconPlus className="size-3.5" stroke={1.75} />
          Add block
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {blockTypes.map((bt) => (
          <DropdownMenuItem key={bt.type} onClick={() => onAdd(bt.type)} className="gap-2.5 py-2">
            <bt.icon className="size-4 text-muted-foreground" stroke={1.75} />
            <div>
              <div className="text-sm font-medium">{bt.label}</div>
              <div className="text-xs text-muted-foreground">{bt.desc}</div>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
