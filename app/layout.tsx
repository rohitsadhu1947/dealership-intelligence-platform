import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dealership Analytics - Lost Leads Intelligence',
  description: 'Transform lost leads into revenue opportunities with actionable insights',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
