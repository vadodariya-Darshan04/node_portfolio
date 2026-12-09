import './globals.css'
import { siteData } from '@/data/portfolio'
import PWARegister from '@/components/PWARegister'

export const viewport = {
  themeColor: '#ffd60a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata = {
  title: `${siteData.name} — ${siteData.tagline}`,
  description: siteData.heroDescription,
  keywords: 'Flutter Developer, Full Stack Developer, Django, Python, MSc IT, Ahmedabad',
  applicationName: siteData.name,
  appleWebApp: { capable: true, title: 'Darshan', statusBarStyle: 'default' },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  openGraph: {
    title: siteData.name,
    description: siteData.heroDescription,
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;800;900&family=JetBrains+Mono:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body className="bg-sun font-body text-ink">
        {children}
        <PWARegister />
      </body>
    </html>
  )
}
