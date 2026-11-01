import React from 'react'
import './styles.css'
import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import LocalBusinessJsonLd from './components/local-business-json-ld'
import { siteDescription, siteName, siteUrl } from '@/lib/site'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['200'],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Frisør i Haslum, Bærum`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    type: 'website',
    locale: 'nb_NO',
    siteName,
    title: `${siteName} | Frisør i Haslum, Bærum`,
    description: siteDescription,
    images: [
      {
        url: '/landing-page.webp',
        alt: `${siteName} – frisørsalong i Haslum`,
      },
    ],
  },
  icons: {
    icon: '/icon.ico',
    shortcut: '/icon.ico',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="no">
      <body className={`${poppins.variable} antialiased`}>
        <LocalBusinessJsonLd />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
