import { Button } from '@/components/ui/Button'
import { HiArrowRight } from 'react-icons/hi'
import { MdSupportAgent } from 'react-icons/md'

export function CTABanner() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-container mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-blue-700 to-blue-900 p-8 text-white md:p-10">
          <div className="pointer-events-none absolute -right-8 top-1/2 h-[260px] w-[260px] -translate-y-1/2 rounded-full border border-white/20" />
          <div className="pointer-events-none absolute -right-20 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-36 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-6 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-white">
                <MdSupportAgent className="h-6 w-6 text-primary" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                  Want to Learn More About Our Training Solutions?
                </h2>
                <p className="mt-2 text-white/90">
                  Get Expert Guidance for Your Team&apos;s Success!
                </p>
              </div>
            </div>

            <Button variant="outline" className="border border-blue-100 bg-white text-primary shadow-[0_8px_20px_rgba(17,24,39,0.2)] hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-blue-50 hover:shadow-[0_14px_26px_rgba(17,24,39,0.26)]">
              <span className="inline-flex items-center gap-2">
                Contact Us
                <HiArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}