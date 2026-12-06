import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { catalog } from '@/data/catalog'

export function HomePage() {
  const [pipeline, learning] = catalog.sites

  return (
    <div className="space-y-8">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">osako</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-mute sm:text-base">{catalog.author.blurb}</p>
      </header>

      <section
        aria-label="舞台"
        className="relative overflow-hidden rounded-[2rem] border border-hairline bg-stage shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]"
      >
        {/* Graph-paper stage */}
        <div className="relative min-h-[28rem] sm:min-h-[34rem]">
          <div aria-hidden className="stage-grid absolute inset-0" />

          {/* Color capsules for refraction — behind the glass, like the docs weather card */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-56 w-[22rem] sm:h-64 sm:w-[28rem]">
              <span className="absolute left-6 top-8 h-10 w-28 -rotate-12 rounded-full bg-[#60a5fa]/80 blur-[1px]" />
              <span className="absolute right-4 top-12 h-10 w-32 rotate-6 rounded-full bg-[#34d399]/80" />
              <span className="absolute bottom-10 left-16 h-10 w-24 rotate-3 rounded-full bg-[#f59e0b]/75" />
              <span className="absolute bottom-8 right-10 h-10 w-28 -rotate-6 rounded-full bg-[#a78bfa]/80" />
              <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]/35 blur-xl" />
            </div>
          </div>

          <div className="relative z-10 flex min-h-[28rem] flex-col items-center justify-center gap-8 px-4 py-14 sm:min-h-[34rem] sm:gap-10">
            {/* Avatar as circular mark on the stage */}
            <GlassCard className="rounded-full p-2 shadow-[0_20px_50px_rgb(17_24_39/0.08)] !rounded-full">
              <img
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
                alt="osako"
                width={168}
                height={168}
                className="size-36 rounded-full object-cover sm:size-[10.5rem]"
                decoding="async"
              />
            </GlassCard>

            {/* Works first, writing outbound apart — group gaps ≥ 2× in-group (Liquid Glass layout) */}
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3">
              <div role="group" aria-label="作品" className="flex flex-wrap items-center justify-center gap-2">
                <GlassButton size="lg" material="tinted" className="bg-ink text-white" asChild>
                  <a href={pipeline.url} target="_blank" rel="noreferrer">
                    {pipeline.name}
                  </a>
                </GlassButton>
                <GlassButton size="lg" asChild>
                  <a href={learning.url} target="_blank" rel="noreferrer">
                    {learning.name}
                  </a>
                </GlassButton>
              </div>
              <div role="group" aria-label="写作" className="flex items-center justify-center">
                <GlassButton size="lg" material="tinted" className="bg-vial text-white" asChild>
                  <a href={catalog.author.xueqiu.url} target="_blank" rel="noreferrer">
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
