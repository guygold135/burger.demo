import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Heebo, Oswald } from 'next/font/google'
import './globals.css'

const heebo = Heebo({
  variable: '--font-heebo',
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '700', '800', '900'],
})

const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: "CRUSH | קראש' קראפט בורגר",
  description:
    'חומרי גלם קשוחים. קראפט בורגר אמיתי. בשר אנטריקוט מיושן, לחמניות שנאפות במקום, ורטבים שנרקחים באובססיביות.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${heebo.variable} ${oswald.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
