import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { HiCheckCircle } from 'react-icons/hi'

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50/50 py-12 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1760px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[36px] border border-blue-100/80 bg-[linear-gradient(135deg,#eef4ff_0%,#f5f8ff_48%,#edf3ff_100%)] shadow-[0_22px_60px_rgba(15,23,42,0.12)]">
          <div className="grid grid-cols-1 items-center gap-12 px-6 py-10 md:grid-cols-[0.95fr_1.05fr] md:px-14 md:py-14 lg:px-20 lg:py-16 xl:px-24">
            {/* Left Content */}
            <div className="flex max-w-[760px] flex-col justify-center text-left">
              <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-black md:mb-10 md:text-[4.25rem] lg:text-[5.15rem] xl:text-[5.45rem] md:leading-[0.92] md:tracking-[-0.05em]">
                <span className="block md:whitespace-nowrap">
                  Next-Gen <span className="text-primary">Expertise</span>
                </span>
                <span className="block md:whitespace-nowrap">
                  For Your <span className="text-primary">Enterprise</span>
                </span>
              </h1>

              <p className="mb-8 max-w-[32ch] text-lg font-medium leading-[1.4] text-slate-900 md:mb-12 md:text-[1.55rem] md:leading-[1.45]">
                <span className="block md:whitespace-nowrap">Cultivate high-performance teams</span>
                <span className="block md:whitespace-nowrap">through expert learning.</span>
              </p>

              <div className="mb-10 flex flex-wrap gap-x-8 gap-y-4 md:mb-12">
                {['Tailored Solutions', 'Industry Insights', 'Expert Guidance'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <HiCheckCircle className="h-6 w-6 shrink-0 text-emerald-500 md:h-7 md:w-7" aria-hidden="true" />
                    <span className="text-sm font-semibold leading-none text-slate-900 md:text-[1.04rem]">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                variant="primary"
                className="w-full sm:w-fit rounded-[14px] px-10 py-4 text-base font-semibold shadow-[0_14px_26px_rgba(14,94,255,0.26)] transition-all hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-[0_18px_30px_rgba(30,64,175,0.28)] md:text-[1.06rem]"
              >
                Enquire Now
              </Button>
            </div>

            {/* Right Image */}
            <div className="relative flex items-center justify-center md:items-end md:justify-end">
              <div className="relative w-full max-w-[450px] md:max-w-[780px]">
                <div className="pointer-events-none absolute inset-x-10 top-8 h-[82%] rounded-full bg-white/60 blur-[40px] md:blur-[80px]" />
                <div className="pointer-events-none absolute bottom-4 left-24 right-16 h-20 rounded-full bg-blue-300/20 blur-2xl md:blur-3xl" />
                <Image
                  src="/hero-enterprise-team.svg"
                  alt="Two business professionals representing enterprise learning expertise"
                  width={860}
                  height={720}
                  priority
                  className="relative z-10 h-auto w-full drop-shadow-[0_15px_30px_rgba(15,23,42,0.12)] md:drop-shadow-[0_22px_42px_rgba(15,23,42,0.18)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
