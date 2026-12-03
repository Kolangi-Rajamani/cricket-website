export const PLAYER_AVATAR_FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' fill='%23142833'/%3E%3Ccircle cx='64' cy='46' r='22' fill='%23009270' fill-opacity='0.35' stroke='%23009270' stroke-width='3'/%3E%3Cpath d='M24 114c0-22 18-36 40-36s40 14 40 36' fill='%23009270' fill-opacity='0.25' stroke='%23009270' stroke-width='3'/%3E%3C/svg%3E";

export const getPlayerAvatarFallback = (name = '') => {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;') || 'PC';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="18" fill="#142833"/><circle cx="64" cy="48" r="34" fill="#009270" fill-opacity=".22"/><text x="64" y="58" fill="#6ee7b7" font-family="Arial,sans-serif" font-size="30" font-weight="700" text-anchor="middle" dominant-baseline="middle">${initials}</text><path d="M22 116c3-22 18-34 42-34s39 12 42 34" fill="#009270" fill-opacity=".35"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

export const TEAM_FLAG_FALLBACK = 'https://flagcdn.com/w160/un.png';

export const NEWS_COVER_FALLBACK =
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop&q=80';
