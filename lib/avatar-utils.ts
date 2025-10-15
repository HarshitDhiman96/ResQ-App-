/**
 * Avatar utilities for generating default avatars and handling profile pictures
 */

// Generate a default avatar URL using UI Avatars service
export function generateDefaultAvatar(name: string, size: number = 128): string {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  // Create a consistent color based on the name
  const colors = [
    '4F46E5', // Indigo
    '7C3AED', // Violet
    'DC2626', // Red
    'EA580C', // Orange
    '059669', // Emerald
    '0891B2', // Cyan
    'C2410C', // Orange-700
    '7C2D12', // Amber-800
    '5B21B6', // Purple-800
    '1E40AF', // Blue-800
  ]

  const colorIndex = name.length % colors.length
  const backgroundColor = colors[colorIndex]

  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&size=${size}&background=${backgroundColor}&color=fff&bold=true&format=png`
}

// Generate initials from name
export function getInitials(name: string): string {
  if (!name) return 'U'
  
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// Get avatar URL with fallback to generated avatar
export function getAvatarUrl(user: { name: string; avatar?: string | null }, size: number = 128): string {
  if (user.avatar) {
    return user.avatar
  }
  
  return generateDefaultAvatar(user.name, size)
}

// Create a profile picture placeholder that works offline
export function createProfilePlaceholder(name: string, size: number = 128): string {
  const initials = getInitials(name)
  
  // Create SVG data URL for offline functionality
  const svg = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#4F46E5;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#7C3AED;stop-opacity:1" />
        </linearGradient>
      </defs>
      <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="url(#grad)"/>
      <text x="50%" y="50%" text-anchor="middle" dy="0.35em" fill="white" font-family="Arial, sans-serif" font-size="${size * 0.4}" font-weight="bold">${initials}</text>
    </svg>
  `.trim()
  
  return `data:image/svg+xml;base64,${btoa(svg)}`
}

// Validate and sanitize avatar URL
export function sanitizeAvatarUrl(url: string | null | undefined): string | null {
  if (!url) return null
  
  try {
    // Check if it's a valid URL
    new URL(url)
    return url
  } catch {
    // If not a valid URL, return null to fallback to generated avatar
    return null
  }
}