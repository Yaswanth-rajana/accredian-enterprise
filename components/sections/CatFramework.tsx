import { HiOutlineCodeBracket, HiOutlineLightBulb, HiOutlineWrenchScrewdriver } from 'react-icons/hi2'

export function CatFramework() {
  const steps = [
    { word: 'Concept', desc: 'Foundational knowledge for deep subject understanding.', icon: HiOutlineLightBulb },
    { word: 'Application', desc: 'Practical implementation through real-world scenarios.', icon: HiOutlineCodeBracket },
    { word: 'Tools', desc: 'Resources and techniques for effective skill mastery.', icon: HiOutlineWrenchScrewdriver },
  ]

  return (
    <section className="bg-background py-12 md:py-20 overflow-hidden">
      <div className="max-w-container mx-auto px-4 md:px-8 lg:px-16">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="text-2xl font-bold md:text-4xl lg:text-5xl">
            The <span className="text-primary">CAT Framework</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-text-light">Our Proven Approach to Learning Excellence</p>
        </div>

        {/* Desktop View */}
        <div className="relative mx-auto hidden h-[400px] max-w-[980px] md:block">
          <svg
            className="pointer-events-none absolute -left-[10%] top-[60%] h-[180px] w-[120%] -translate-y-1/2 text-primary/30"
            viewBox="0 0 1140 180"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M44 100 C176 36, 286 164, 418 100 C550 36, 660 164, 792 100 C924 36, 1034 164, 1096 100"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="12 8"
              strokeLinecap="round"
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 z-10">
            {steps.map((step, index) => {
              const positions = ['left-[15%] top-[55%]', 'left-1/2 top-[55%]', 'left-[85%] top-[55%]']
              return (
                <div
                  key={step.word}
                  className={`absolute w-64 -translate-x-1/2 -translate-y-1/2 rounded-[2.5rem] border border-blue-50 bg-white/90 backdrop-blur-sm p-8 text-center shadow-xl shadow-blue-900/5 ${positions[index]}`}
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                    <step.icon className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-3 text-2xl font-black tracking-tight text-text-dark lg:text-3xl">{step.word}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile View */}
        <div className="grid grid-cols-1 gap-6 md:hidden">
          {steps.map((step) => (
            <div key={step.word} className="flex flex-col items-center rounded-3xl border border-blue-50 bg-white p-10 text-center shadow-lg shadow-blue-900/5">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                <step.icon className="h-8 w-8" strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-2xl font-black tracking-tight text-text-dark">{step.word}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}