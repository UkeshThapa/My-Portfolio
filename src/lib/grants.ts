import type { Grant } from './portfolio';
export function grantStatus(grant: Grant, today: string): string | null {
  const {start_date:start,end_date:end,status_override:override} = grant;
  if (start && end && end < start.slice(0,end.length)) throw new Error('Reversed grant dates: ' + grant.id);
  if (override) return override;
  if (start && start > today) return 'Upcoming';
  if (end && end < today.slice(0,end.length)) return 'Completed';
  return start && end ? 'Active' : null;
}
