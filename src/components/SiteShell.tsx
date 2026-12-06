import { Link, Outlet, useLocation } from 'react-router-dom'
import { GlassButton } from '@/components/liquid-glass'
import { PageBackdrop } from '@/components/PageBackdrop'
import { catalog } from '@/data/catalog'

export function SiteShell() {
  const { pathname } = useLocation()
  const home = pathname === '/'

  return (
    <div className="relative min-h-dvh text-ink">
      <PageBackdrop />
      <header className="relative z-40">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/" className="text-[15px] font-semibold tracking-tight text-ink">
            osako
          </Link>
          <nav
            className="flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-1.5 py-1.5 shadow-[0_1px_0_rgb(17_24_39/0.04)]"
            aria-label="主导航"
          >
            <GlassButton size="sm" material={home ? 'tinted' : 'clear'} className={home ? 'bg-ink text-white' : ''} asChild>
              <Link to="/">Home</Link>
            </GlassButton>
            <GlassButton size="sm" asChild>
              <a href={catalog.sites[0].url} target="_blank" rel="noreferrer">
                管线
              </a>
            </GlassButton>
            <GlassButton size="sm" asChild>
              <a href={catalog.sites[1].url} target="_blank" rel="noreferrer">
                学习
              </a>
            </GlassButton>
            <GlassButton size="sm" material="tinted" className="bg-vial text-white" asChild>
              <a href={catalog.author.xueqiu.url} target="_blank" rel="noreferrer">
                雪球
              </a>
            </GlassButton>
          </nav>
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
