export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function normalizeHandle(raw: string): string {
  return raw.trim().replace(/^@+/, '');
}
