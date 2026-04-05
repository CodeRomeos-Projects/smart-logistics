/**
 * Get user initials from a full name (max 2 characters).
 * E.g. "Trader One" → "TO"
 */
export function getUserInitials(name: string): string {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

/**
 * Format a date string into a human-readable relative time.
 * E.g. "Just now", "5m", "3h", "2d", or a locale date string.
 */
export function formatRelativeDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d`;

    return date.toLocaleDateString();
}

/**
 * Build storage URL for an asset path (e.g. avatar, cover, post image).
 * Returns undefined if the path is falsy.
 */
export function storageUrl(path?: string | null): string | undefined {
    return path ? `/storage/${path}` : undefined;
}
