import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { GlassButton } from '@/components/liquid-glass'

export function NotFoundPage() {
  useEffect(() => {
    document.title = '没有这个页面 · osako'
    return () => {
      document.title = 'osako'
    }
  }, [])

  return (
    <section
      aria-label="空状态"
      className="relative overflow-hidden rounded-[1.75rem] border border-hairline bg-stage shadow-[inset_0_1px_0_rgb(255_255_255/0.75)] sm:rounded-[2rem]"
    >
      <div className="relative min-h-[22rem] sm:min-h-[24rem]">
        <div aria-hidden className="stage-grid absolute inset-0" />
        {/* Capsules stay in the corners, clear of the title, line, and button */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute left-5 top-5 h-8 w-20 -rotate-12 rounded-full bg-[#60a5fa]/32 sm:left-8 sm:top-7 sm:h-9 sm:w-24" />
          <span className="absolute right-5 top-7 h-8 w-[4.75rem] rotate-8 rounded-full bg-[#a78bfa]/32 sm:right-8 sm:top-8 sm:h-9 sm:w-24" />
          <span className="absolute bottom-5 right-6 h-8 w-[4.5rem] -rotate-6 rounded-full bg-[#34d399]/28 sm:bottom-7 sm:right-10 sm:h-9 sm:w-20" />
        </div>

        <div className="relative z-10 flex min-h-[22rem] flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[24rem] sm:py-20">
          <p className="text-[11px] font-medium tracking-[0.22em] text-soft">404</p>
          <h1 className="mt-3 text-[1.375rem] font-semibold tracking-tight text-ink sm:text-[1.5rem]">
            没有这个页面
          </h1>
          <p className="zh-empty mx-auto mt-3 max-w-[18rem]">链接可能写错了，或页面已经换了地方。</p>
          <div className="mt-8">
            <GlassButton size="lg" material="tinted" className="bg-ink !font-medium text-white" asChild>
              <Link to="/">回首页</Link>
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  )
}
