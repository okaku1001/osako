import { Link, Outlet } from 'react-router-dom'
import { PageBackdrop } from '@/components/PageBackdrop'

export function SiteShell() {
  return (
    <div className="relative min-h-dvh text-ink">
      <PageBackdrop />
      <header className="relative z-40">
        <div className="mx-auto flex h-[3.75rem] max-w-5xl items-center px-5 sm:h-16 sm:px-8">
          <Link
            to="/"
            className="mark-osako text-[15px] text-ink/90 transition-opacity hover:text-ink hover:opacity-100"
          >
            osako
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 pt-4 sm:px-8 sm:pt-8">
        <Outlet />
      </main>

      <footer className="mx-auto max-w-5xl px-5 pb-10 text-center text-[11px] leading-relaxed tracking-[0.04em] text-soft sm:px-8">
        <p>
          UI includes Liquid Glass (MIT) by{' '}
          <a
            className="text-mute underline decoration-hairline underline-offset-[3px] transition-colors hover:text-ink"
            href="https://github.com/bilalgursen/liquid-glass"
            target="_blank"
            rel="noreferrer"
          >
            Bilal Gürşen
          </a>
        </p>
      </footer>
    </div>
  )
}
