export function getScoreColor(score: number | null): string {
  if (score === null) return 'bg-secondary text-muted-foreground'
  if (score >= 80) return 'bg-ui-green/15 text-ui-green'
  if (score >= 60) return 'bg-ui-gold/15 text-ui-gold-900'
  return 'bg-destructive/10 text-destructive'
}

export function getScoreTextColor(score: number | null): string {
  if (score === null) return 'text-muted-foreground'
  if (score >= 80) return 'text-ui-green'
  if (score >= 60) return 'text-ui-gold-900'
  return 'text-destructive'
}
