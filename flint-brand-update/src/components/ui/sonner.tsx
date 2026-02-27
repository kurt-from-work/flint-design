"use client"

import {
  IconCircleCheck,
  IconInfoCircle,
  IconAlertTriangle,
  IconAlertOctagon,
  IconLoader2,
} from "@tabler/icons-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <IconCircleCheck className="size-4" stroke={1.75} />,
        info: <IconInfoCircle className="size-4" stroke={1.75} />,
        warning: <IconAlertTriangle className="size-4" stroke={1.75} />,
        error: <IconAlertOctagon className="size-4" stroke={1.75} />,
        loading: <IconLoader2 className="size-4 animate-spin" stroke={1.75} />,
      }}
      position="bottom-right"
      offset="1.5rem"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
