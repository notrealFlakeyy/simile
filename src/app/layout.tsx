import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/dm-sans/wght.css'
import { type Metadata } from 'next'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: 'Hälsa ur ett större perspektiv | Simile',
  description:
    'Hos Simile finns plats för frågor, samtal och individuella möten.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className="antialiased">
      <body className="flex min-h-full">
        <div className="flex w-full flex-col">{children}</div>
      </body>
    </html>
  )
}
