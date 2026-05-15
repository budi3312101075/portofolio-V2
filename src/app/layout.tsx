import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { Settings } from '@/components/common/Settings'
import { ThemeProvider } from '@/provider/themesProvider'
import Tawk from '@/components/common/Tawk'
import GithubStar from '@/components/common/GithubStar'

export const metadata: Metadata = {
  title: 'Budi Prayoga | Portfolio',
  description: 'Budi Prayoga | Portfolio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="mb-10">{children}</main>
          {/* <Footer /> */}
          <Settings />
          <GithubStar />
          {/* <Tawk /> */}
        </ThemeProvider>
      </body>
    </html>
  )
}
