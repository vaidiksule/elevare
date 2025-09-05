import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Attract High-Ticket Coaching Clients | Digital Funnel Expert',
  description: 'I help coaches & consultants design simple client acquisition funnels that bring in premium clients consistently.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
