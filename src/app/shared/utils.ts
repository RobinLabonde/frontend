/**
 * Extract up to two initials from a display name.
 *
 * @example getInitials('John Doe') → 'JD'
 * @example getInitials('Alice') → 'A'
 * @example getInitials('') → ''
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((w) => w.length > 0)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
