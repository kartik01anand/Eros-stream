import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Eros Stream — Prototypes',
  description: 'UI prototypes for erosstream.com.br',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
