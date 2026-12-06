import { Link } from 'react-router-dom'
import { GlassButton } from '@/components/liquid-glass'

export function NotFoundPage() {
  return (
    <section
      aria-label="空状态"
      className="relative overflow-hidden rounded-[1.75rem] border border-hairline bg-stage shadow-[inset_0_1px_0_rgb(255_255_255/0.75)] sm:rounded-[2rem]"
    >
      <div className="relative min-h-[22rem] sm:min-h-[24rem]">
        <div aria-hidden className="stage-grid absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-40 w-[18rem] sm:w-[22rem]">
            <span className="absolute left-6 top-8 h-8 w-20 -rotate-12 rounded-full bg-[#60a5fa]/45" />
            <span className="absolute right-4 top-10 h-8 w-24 rotate-6 rounded-full bg-[#a78bfa]/45" />
            <span className="absolute bottom-6 left-1/3 h-8 w-20 rounded-full bg-[#34d399]/40" />
          </div>
        </div>

        <div className="relative z-10 flex min-h-[22rem] flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[24rem] sm:py-20">
          <p className="text-[11px] font-medium tracking-[0.22em] text-soft">404</p>
          <h1 className="mt-3 text-[1.375rem] font-semibold tracking-tight text-ink sm:text-[1.5rem]">
            没有这个页面
          </h1>
          <p className="zh-empty mx-auto mt-3 max-w-[18rem]">链接可能写错了，或页面已经换了地方。</p>
          <div className="mt-8">
            <GlassButton size="lg" material="tinted" className="bg-ink font-medium text-white" asChild>
              <Link to="/">回首页</Link>
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  )
}
