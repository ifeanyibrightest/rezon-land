import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'Rezon Land Lease Lagos | Premium Land Under Lease',
  description: 'Prime land available for lease across Lagos. Commercial, residential and industrial plots. Contact +234(0)704 904 8222',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
