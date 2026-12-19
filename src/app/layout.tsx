// oxlint-disable-next-line react/only-export-components
import type { Metadata } from 'next'
import './globals.css'

// oxlint-disable-next-line react/only-export-components
export const metadata: Metadata = {
  title: 'Aurentric Platforms | Inteligencia Artificial, Agentes & Automatización',
  description:
    'Aurentric Platforms es la firma matriz desarrolladora de ecosistemas de Inteligencia Artificial, Agentes autónomos para WhatsApp y Voz, y plataformas SaaS empresariales.',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }, { url: '/favicon.ico' }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#1d1d1f] antialiased selection:bg-[#0071e3] selection:text-white">
        {children}
      </body>
    </html>
  )
}
