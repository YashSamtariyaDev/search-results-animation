import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";

// Custom short locale
const shortEnLocale = {
  ...enUS,
  formatDistance: (token: string, count: number) => {
    const format: Record<string, string> = {
      lessThanXMinutes: `${count}m`,
      xMinutes: `${count}m`,
      aboutXHours: `${count}h`,
      xHours: `${count}h`,
      xDays: `${count}d`,
      aboutXMonths: `${count}mo`,
      xMonths: `${count}mo`,
      aboutXYears: `${count}y`,
      xYears: `${count}y`,
      halfAMinute: "30s",
      lessThanXSeconds: `${count}s`,
      xSeconds: `${count}s`,
    };
    return format[token] || "";
  },
};

export function getRelativeTimeLabel(date: Date) {
  return formatDistanceToNow(date, {
    locale: shortEnLocale,
    addSuffix: false, // we don't need "ago"
  });
}

// Custom text processing utilities
export function extractSearchMatches(text: string, query: string): { before: string; match: string; after: string }[] {
  if (!query.trim()) return [{ before: text, match: '', after: '' }];
  
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  const matches = [];
  
  for (let i = 0; i < parts.length; i += 2) {
    matches.push({
      before: parts[i] || '',
      match: parts[i + 1] || '',
      after: ''
    });
  }
  
  return matches;
}

export function generateUniqueId(): string {
  return `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').toLowerCase();
}
