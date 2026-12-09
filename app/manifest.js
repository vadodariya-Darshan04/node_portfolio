export default function manifest() {
  return {
    name: 'Darshan Vadodariya — Portfolio',
    short_name: 'Darshan',
    description: 'Full-Stack Developer & Creative Technologist',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#ffd60a',
    theme_color: '#ffd60a',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
