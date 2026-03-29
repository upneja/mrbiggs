import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Mr. Biggs Bar & Grill | Hell\'s Kitchen | Drag Race Viewing Parties',
  description: 'Where Hell\'s Kitchen parties. LGBTQ+ friendly bar & grill featuring Drag Race viewing parties, $5 frozen margaritas, and late-night food until 1:45 AM.',
  keywords: 'Hell\'s Kitchen, Drag Race viewing party, late night food, LGBTQ+ friendly, happy hour, burgers, wings',
  openGraph: {
    title: 'Mr. Biggs Bar & Grill | Hell\'s Kitchen',
    description: 'Where Hell\'s Kitchen parties. LGBTQ+ friendly bar & grill.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.variable}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

