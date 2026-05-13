import type { Metadata, Viewport } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Kings Paint | Premium Paints & Coatings',
    template: '%s | Kings Paint',
  },
  description: 'Premium quality paints and coatings for interior, exterior, and industrial applications. Made in Ghana, trusted by professionals.',
  keywords: ['paint', 'coatings', 'interior paint', 'exterior paint', 'Ghana', 'premium paint'],
  authors: [{ name: 'Kings Paint' }],
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    siteName: 'Kings Paint',
  },
}

export const viewport: Viewport = {
  themeColor: '#0D0D0D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              style: {
                background: 'var(--brand-ink)',
                color: 'var(--brand-parchment)',
                border: '1px solid var(--brand-graphite)',
              },
            }}
          />
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
