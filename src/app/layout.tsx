import { type Metadata } from 'next'
import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/dm-sans/wght.css'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - DeceptiConf',
    default: 'Simile',
  },
  description: 'Simile',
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
