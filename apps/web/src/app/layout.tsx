// ARCHIVE: project frozen/suspended and renamed to O [Oxygen] Agent; no longer current.
import type { Metadata } from 'next'
import './globals.css'
import { SessionsProvider } from '@/hooks/useSessions'
import { Sidebar } from '@/components/Sidebar'

export const metadata: Metadata = {
  title: '[ARCHIVE] O [Oxygen] Agent | Fathom Control Plane',
  description: 'ARCHIVE: the Fathom project is frozen, suspended, and has been renamed to O [Oxygen] Agent. This control plane remains as a historical reference.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="ops-app h-screen overflow-hidden">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SessionsProvider>
          <div className="flex h-full min-h-0 flex-col">
            <div role="status" className="shrink-0 border-b border-red-900/40 bg-red-950 px-4 py-2 text-center text-xs font-semibold tracking-wide text-red-100">
              ARCHIVE: this project is frozen, suspended, no longer current, and renamed to O [Oxygen] Agent.
            </div>
            <div className="ops-shell flex min-h-0 flex-1">
              <Sidebar />
              <main id="main-content" tabIndex={-1} className="ops-main flex min-w-0 flex-1 flex-col overflow-hidden">{children}</main>
            </div>
          </div>
        </SessionsProvider>
      </body>
    </html>
  )
}