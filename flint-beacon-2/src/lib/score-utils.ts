export function getScoreColor(score: number | null): string {
  if (score === null) return 'bg-secondary text-muted-foreground'
  if (score >= 80) return 'bg-status-green/15 text-status-green'
  if (score >= 60) return 'bg-secondary text-foreground'
  return 'bg-destructive/10 text-destructive'
}

export function getScoreTextColor(score: number | null): string {
  if (score === null) return 'text-muted-foreground'
  if (score >= 80) return 'text-status-green'
  if (score >= 60) return 'text-foreground'
  return 'text-destructive'
}
