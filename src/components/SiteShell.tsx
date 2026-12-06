import { Link, Outlet } from 'react-router-dom'
import { PageBackdrop } from '@/components/PageBackdrop'

export function SiteShell() {
  return (
    <div className="relative min-h-dvh text-ink">
      <PageBackdrop />
      <header className="relative z-40">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-4 sm:px-6">
          <Link to="/" className="text-[15px] font-semibold tracking-tight text-ink">
            osako
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
        <Outlet />
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-mute sm:px-6">
        <p>
          UI includes Liquid Glass (MIT) by{' '}
          <a className="underline decoration-hairline underline-offset-2" href="https://github.com/bilalgursen/liquid-glass" target="_blank" rel="noreferrer">
            Bilal Gürşen
          </a>
        </p>
      </footer>
    </div>
  )
}
