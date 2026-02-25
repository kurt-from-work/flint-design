// ---------------------------------------------------------------------------
// Flint K12 Brand Update -- Mantine -> shadcn/ui migration reference
// ---------------------------------------------------------------------------
//
// Each entry documents how a Mantine component maps to its shadcn/ui (or
// Tailwind-native) equivalent, with notes on key API differences.
// ---------------------------------------------------------------------------

export interface ComponentMapping {
  mantine: string;
  shadcn: string;
  notes: string;
}

export const MANTINE_TO_SHADCN: Record<string, ComponentMapping> = {
  Button: {
    mantine: 'Button',
    shadcn: 'Button',
    notes:
      'Variant map: filled->default, outline->outline, subtle->ghost, light->secondary. ' +
      'Remove compact prop (use size="sm" instead). Replace leftIcon/rightIcon with child ' +
      '<Icon /> elements positioned via flex. Remove uppercase prop; apply className if needed.',
  },

  TextInput: {
    mantine: 'TextInput',
    shadcn: 'Input',
    notes:
      'shadcn Input is unstyled label-wise; wrap with Label component for label/description/error. ' +
      'Replace withAsterisk with <Label> containing a required indicator. Remove radius prop; use className.',
  },

  Select: {
    mantine: 'Select',
    shadcn: 'Select',
    notes:
      'shadcn Select uses compound components: <Select><SelectTrigger><SelectValue /></SelectTrigger>' +
      '<SelectContent><SelectItem value="..." /></SelectContent></Select>. ' +
      'Replace data={[]} array with SelectItem children. searchable selects require Combobox (cmdk).',
  },

  Checkbox: {
    mantine: 'Checkbox',
    shadcn: 'Checkbox',
    notes:
      'shadcn Checkbox is a controlled primitive; pair with Label for text. ' +
      'Replace checked/onChange with checked/onCheckedChange (returns boolean | "indeterminate").',
  },

  Switch: {
    mantine: 'Switch',
    shadcn: 'Switch',
    notes:
      'API is nearly identical. Replace checked/onChange with checked/onCheckedChange. ' +
      'Remove onLabel/offLabel props; use adjacent Label or text instead.',
  },

  Textarea: {
    mantine: 'Textarea',
    shadcn: 'Textarea',
    notes:
      'Direct replacement. Remove autosize prop; use className="resize-none" and rows for fixed height, ' +
      'or implement auto-resize with a ref-based hook. Wrap with Label for label/error.',
  },

  Modal: {
    mantine: 'Modal',
    shadcn: 'Dialog',
    notes:
      'shadcn Dialog uses compound components: <Dialog><DialogTrigger /><DialogContent>' +
      '<DialogHeader><DialogTitle /><DialogDescription /></DialogHeader>{children}' +
      '<DialogFooter /></DialogContent></Dialog>. Replace opened/onClose with open/onOpenChange. ' +
      'Remove centered prop; dialog is centered by default. Remove overlayProps; customize via DialogOverlay.',
  },

  Tabs: {
    mantine: 'Tabs',
    shadcn: 'Tabs',
    notes:
      'Compound structure: <Tabs defaultValue="..."><TabsList><TabsTrigger value="..." />' +
      '</TabsList><TabsContent value="..." /></Tabs>. Replace Tabs.Tab with TabsTrigger and ' +
      'Tabs.Panel with TabsContent. value prop moves from Tabs.Tab to TabsTrigger.',
  },

  Table: {
    mantine: 'Table',
    shadcn: 'Table',
    notes:
      'shadcn Table provides styled wrappers: <Table><TableHeader><TableRow><TableHead />' +
      '</TableRow></TableHeader><TableBody><TableRow><TableCell /></TableRow></TableBody></Table>. ' +
      'Replace Mantine\'s data prop / rows render with explicit JSX mapping.',
  },

  Menu: {
    mantine: 'Menu',
    shadcn: 'DropdownMenu',
    notes:
      'Compound structure: <DropdownMenu><DropdownMenuTrigger /><DropdownMenuContent>' +
      '<DropdownMenuItem /><DropdownMenuSeparator /></DropdownMenuContent></DropdownMenu>. ' +
      'Replace Menu.Target with DropdownMenuTrigger. Replace Menu.Item with DropdownMenuItem. ' +
      'Replace Menu.Divider with DropdownMenuSeparator.',
  },

  Notification: {
    mantine: 'Notification / notifications.show()',
    shadcn: 'Sonner toast',
    notes:
      'Replace @mantine/notifications with sonner. Call toast("Title", { description }) or ' +
      'toast.success / toast.error. Add <Toaster /> to root layout. Remove autoClose prop; ' +
      'use duration option instead.',
  },

  Card: {
    mantine: 'Card',
    shadcn: 'Card',
    notes:
      'Compound structure: <Card><CardHeader><CardTitle /><CardDescription /></CardHeader>' +
      '<CardContent /><CardFooter /></Card>. Replace Card.Section with a div + className. ' +
      'Remove padding/radius/shadow props; control via className.',
  },

  Badge: {
    mantine: 'Badge',
    shadcn: 'Badge',
    notes:
      'Variant map: filled->default, light->secondary, outline->outline. ' +
      'Remove size/radius props; use className for size adjustments. ' +
      'Replace leftSection with a child icon element.',
  },

  NavLink: {
    mantine: 'NavLink',
    shadcn: 'Custom NavItem with cn()',
    notes:
      'No direct shadcn equivalent. Build a custom NavItem component using Button variant="ghost" ' +
      'or a plain anchor/Link with cn() for active state styling. Replace active prop with ' +
      'pathname comparison. Replace leftSection/rightSection with flex children.',
  },

  Tooltip: {
    mantine: 'Tooltip',
    shadcn: 'Tooltip',
    notes:
      'Requires TooltipProvider at app root. Structure: <TooltipProvider><Tooltip>' +
      '<TooltipTrigger>{child}</TooltipTrigger><TooltipContent>{text}</TooltipContent>' +
      '</Tooltip></TooltipProvider>. Replace label prop with TooltipContent children.',
  },

  Popover: {
    mantine: 'Popover',
    shadcn: 'Popover',
    notes:
      'Compound structure: <Popover><PopoverTrigger /><PopoverContent /></Popover>. ' +
      'Replace Popover.Target with PopoverTrigger. Replace Popover.Dropdown with PopoverContent. ' +
      'Remove position prop; use side/align props on PopoverContent.',
  },

  Alert: {
    mantine: 'Alert',
    shadcn: 'Alert',
    notes:
      'Structure: <Alert><AlertTitle /><AlertDescription /></Alert>. ' +
      'Replace title prop with AlertTitle child. Replace children with AlertDescription. ' +
      'Replace color prop with variant="default" or variant="destructive".',
  },

  Avatar: {
    mantine: 'Avatar',
    shadcn: 'Avatar',
    notes:
      'Compound structure: <Avatar><AvatarImage src="..." /><AvatarFallback>{initials}' +
      '</AvatarFallback></Avatar>. Replace children (used as fallback in Mantine) with ' +
      'AvatarFallback. Remove radius prop; avatar is rounded by default.',
  },

  Progress: {
    mantine: 'Progress',
    shadcn: 'Progress',
    notes:
      'Replace value prop (same name). Remove color/size props; style the indicator via ' +
      'className or CSS variables. Remove sections prop; for multi-section bars, compose ' +
      'multiple Progress components or use a custom implementation.',
  },

  Accordion: {
    mantine: 'Accordion',
    shadcn: 'Accordion',
    notes:
      'Compound structure: <Accordion type="single" collapsible><AccordionItem value="...">' +
      '<AccordionTrigger /><AccordionContent /></AccordionItem></Accordion>. ' +
      'Replace Accordion.Item control/panel pattern with AccordionTrigger/AccordionContent. ' +
      'Remove chevronPosition; chevron is right-aligned by default.',
  },

  Divider: {
    mantine: 'Divider',
    shadcn: 'Separator',
    notes:
      'Replace orientation prop (same API). Remove label/labelPosition props; for labeled ' +
      'dividers, compose Separator with a centered text span. Remove color prop; use className.',
  },

  Breadcrumbs: {
    mantine: 'Breadcrumbs',
    shadcn: 'Breadcrumb',
    notes:
      'Compound structure: <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="..." />' +
      '</BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage />' +
      '</BreadcrumbItem></BreadcrumbList></Breadcrumb>. Replace separator prop with ' +
      'BreadcrumbSeparator children.',
  },

  ActionIcon: {
    mantine: 'ActionIcon',
    shadcn: 'Button variant="ghost" size="icon"',
    notes:
      'No dedicated ActionIcon in shadcn. Use <Button variant="ghost" size="icon">. ' +
      'Replace color prop with className text color. Remove radius prop; use className for rounding.',
  },

  Paper: {
    mantine: 'Paper',
    shadcn: 'Card or div with bg-card',
    notes:
      'For simple elevation/surface use a div with "bg-card rounded-lg border shadow-sm" classes. ' +
      'For structured content use the Card compound component. Remove p/radius/shadow props; ' +
      'use Tailwind utilities.',
  },

  Group: {
    mantine: 'Group',
    shadcn: 'flex div',
    notes:
      'Replace with <div className="flex items-center gap-*">. Replace position prop with ' +
      'justify-start / justify-center / justify-between / justify-end. Replace spacing prop ' +
      'with Tailwind gap-* utilities. Replace noWrap with flex-nowrap.',
  },

  Stack: {
    mantine: 'Stack',
    shadcn: 'flex flex-col div',
    notes:
      'Replace with <div className="flex flex-col gap-*">. Replace spacing prop with ' +
      'Tailwind gap-* utilities. Replace align prop with items-start / items-center / items-end.',
  },

  Grid: {
    mantine: 'Grid / SimpleGrid',
    shadcn: 'Tailwind grid utilities',
    notes:
      'Replace Grid with <div className="grid grid-cols-* gap-*">. Replace Grid.Col span={n} ' +
      'with col-span-* classes. Replace SimpleGrid cols={n} with grid-cols-{n}. Use responsive ' +
      'prefixes (sm:, md:, lg:) instead of Mantine breakpoint props.',
  },

  Container: {
    mantine: 'Container',
    shadcn: 'max-w-* mx-auto',
    notes:
      'Replace with <div className="mx-auto max-w-screen-xl px-4">. Map Mantine size prop ' +
      'to Tailwind max-w-* utilities: xs->max-w-screen-sm, sm->max-w-screen-md, etc. ' +
      'Remove fluid prop; use max-w-full instead.',
  },

  ScrollArea: {
    mantine: 'ScrollArea',
    shadcn: 'ScrollArea',
    notes:
      'Structure: <ScrollArea className="h-[200px]"><content /><ScrollBar orientation="vertical" />' +
      '</ScrollArea>. Replace type="hover" with default scrollbar behavior. Remove offsetScrollbars; ' +
      'shadcn provides thin styled scrollbars by default.',
  },

  Skeleton: {
    mantine: 'Skeleton',
    shadcn: 'Skeleton',
    notes:
      'Replace <Skeleton height={x} width={y} /> with <Skeleton className="h-[x] w-[y]" />. ' +
      'Remove circle prop; use className="rounded-full" for circular skeletons. Remove animate ' +
      'prop; animation is enabled by default.',
  },
};
