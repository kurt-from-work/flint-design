"use client"

import * as React from "react"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

/* ─────────────────────────────────────────────────────
   Flint Form primitives — presentational only.

   These wrappers associate a Label + Control + Error message
   via aria-describedby so screen readers announce errors.
   No form library required — works with plain React state,
   react-hook-form, or any validation approach.

   Usage:
     <FormField>
       <FormLabel>Email</FormLabel>
       <FormControl>
         <Input aria-invalid={!!error} />
       </FormControl>
       <FormMessage>{error}</FormMessage>
       <FormDescription>We'll never share your email.</FormDescription>
     </FormField>
   ───────────────────────────────────────────────────── */

const FormFieldContext = React.createContext<{
  id: string
  messageId: string
  descriptionId: string
} | null>(null)

function useFormField() {
  const ctx = React.useContext(FormFieldContext)
  if (!ctx) throw new Error("useFormField must be used within <FormField>")
  return ctx
}

/**
 * FormField — wraps a label + control + message group.
 * Auto-generates IDs for aria-describedby association.
 */
function FormField({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const id = React.useId()
  const ctx = React.useMemo(
    () => ({
      id,
      messageId: `${id}-message`,
      descriptionId: `${id}-description`,
    }),
    [id]
  )

  return (
    <FormFieldContext.Provider value={ctx}>
      <div
        data-slot="form-field"
        className={cn("grid gap-2", className)}
        {...props}
      >
        {children}
      </div>
    </FormFieldContext.Provider>
  )
}

/**
 * FormLabel — renders a <Label> linked to the control via htmlFor.
 */
function FormLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  const { id } = useFormField()

  return (
    <Label
      data-slot="form-label"
      htmlFor={id}
      className={cn(className)}
      {...props}
    />
  )
}

/**
 * FormControl — wraps the input element and injects id + aria attributes.
 * Expects a single child element (Input, Select, Textarea, etc.)
 */
function FormControl({
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { id, messageId, descriptionId } = useFormField()

  // Clone the child element to inject id and aria-describedby
  const child = React.Children.only(children) as React.ReactElement<
    Record<string, unknown>
  >
  const cloned = React.cloneElement(child, {
    id,
    "aria-describedby": `${descriptionId} ${messageId}`,
    ...child.props,
  })

  return <>{cloned}</>
}

/**
 * FormDescription — hint text below the input.
 */
function FormDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  const { descriptionId } = useFormField()

  return (
    <p
      data-slot="form-description"
      id={descriptionId}
      className={cn("text-muted-foreground text-xs", className)}
      {...props}
    />
  )
}

/**
 * FormMessage — error or validation message.
 * Only renders when children are provided (truthy).
 */
function FormMessage({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  const { messageId } = useFormField()

  if (!children) return null

  return (
    <p
      data-slot="form-message"
      id={messageId}
      role="alert"
      className={cn("text-destructive text-xs font-medium", className)}
      {...props}
    >
      {children}
    </p>
  )
}

export {
  FormField,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  useFormField,
}
