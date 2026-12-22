import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SITE } from '@/lib/site'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const title = 'manydb: every database in a browser tab'
const description = 'Browse, edit and query PostgreSQL, MySQL, SQLite, SQL Server, Oracle, DuckDB, ClickHouse, Snowflake, BigQuery, Redis, MongoDB and more from a browser tab with manydb --frontend, or from your terminal with the same keys.'
const images = SITE ? [{ url: '/img/preview.png', width: 1200, height: 630, alt: 'The manydb web UI with a table open' }] : undefined

export const metadata: Metadata = {
  title,
  description,
  ...(SITE && { metadataBase: new URL(SITE), alternates: { canonical: '/' } }),
  openGraph: { type: 'website', siteName: 'manydb', title, description, ...(SITE && { url: '/' }), images },
  twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
}
export const viewport: Viewport = { themeColor: '#0a0b10' } // --color-page

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
