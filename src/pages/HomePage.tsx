import { useEffect } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { catalog } from '@/data/catalog'

export function HomePage() {
  const [pipeline, learning] = catalog.sites

  useEffect(() => {
    document.title = 'osako'
  }, [])

  return (
    <div className="space-y-7 sm:space-y-9">
      <header className="mx-auto max-w-xl text-center">
        <h1 className="mark-osako text-[2rem] leading-none text-ink sm:text-[2.25rem]">osako</h1>
        <p className="zh-lede mx-auto mt-4 max-w-[22rem] sm:max-w-[26rem]">{catalog.author.blurb}</p>
      </header>

      <section
        aria-label="舞台"
        className="stage-settle relative overflow-hidden rounded-[1.75rem] border border-hairline bg-stage shadow-[inset_0_1px_0_rgb(255_255_255/0.75)] sm:rounded-[2rem]"
      >
        <div className="relative min-h-[30rem] sm:min-h-[34rem]">
          <div aria-hidden className="stage-grid absolute inset-0" />

          {/* Solid refracting shapes behind glass — no page chrome gradients */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-60 w-[21rem] sm:h-64 sm:w-[27rem]">
              <span className="absolute left-5 top-10 h-9 w-24 -rotate-12 rounded-full bg-[#60a5fa]/70" />
              <span className="absolute right-3 top-14 h-9 w-28 rotate-6 rounded-full bg-[#34d399]/70" />
              <span className="absolute bottom-12 left-14 h-9 w-20 rotate-3 rounded-full bg-[#f59e0b]/65" />
              <span className="absolute bottom-10 right-8 h-9 w-24 -rotate-6 rounded-full bg-[#a78bfa]/70" />
              <span className="absolute left-1/2 top-[46%] size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]/30" />
            </div>
          </div>

          <div className="relative z-10 flex min-h-[30rem] flex-col items-center justify-center gap-9 px-5 py-16 sm:min-h-[34rem] sm:gap-11 sm:px-8 sm:py-[4.5rem]">
            <GlassCard className="rounded-full p-2 shadow-[0_18px_48px_rgb(17_24_39/0.07)] !rounded-full">
              <img
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
                alt="osako"
                width={164}
                height={164}
                className="size-[8.75rem] rounded-full object-cover sm:size-[10.25rem]"
                decoding="async"
              />
            </GlassCard>

            {/* Works first, writing apart — spacing only, no visible section titles */}
            <div className="flex w-full max-w-3xl flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7 sm:gap-y-3">
              <div role="group" aria-label="作品" className="flex flex-wrap items-center justify-center gap-2">
                <GlassButton size="lg" material="tinted" className="bg-ink !font-medium text-white" asChild>
                  <a
                    href={pipeline.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${pipeline.name}（新窗口）`}
                  >
                    {pipeline.name}
                  </a>
                </GlassButton>
                <GlassButton size="lg" className="!font-medium" asChild>
                  <a
                    href={learning.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${learning.name}（新窗口）`}
                  >
                    {learning.name}
                  </a>
                </GlassButton>
              </div>
              <div role="group" aria-label="写作" className="flex items-center justify-center">
                <GlassButton size="lg" material="tinted" className="bg-vial !font-medium text-white" asChild>
                  <a
                    href={catalog.author.xueqiu.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`雪球 · ${catalog.author.xueqiu.handle}（新窗口）`}
                  >
                    雪球 · {catalog.author.xueqiu.handle}
                  </a>
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
