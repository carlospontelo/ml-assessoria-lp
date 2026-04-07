import type { Metadata } from 'next'
import { Inter_Tight, Barlow_Condensed } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Assessoria Premium | Mundo Leilão',
  description: 'Assessoria Premium Mundo Leilão — Os maiores especialistas em leilões ao lado do seu investimento.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${interTight.variable} ${barlowCondensed.variable}`}>
      <body>{children}</body>
    </html>
  )
}
