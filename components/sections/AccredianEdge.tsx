import {
  HiArrowsExpand,
  HiBadgeCheck,
  HiChip,
  HiCube,
  HiLightBulb,
  HiRefresh,
  HiUserGroup,
} from 'react-icons/hi'

export function AccredianEdge() {
  const features = [
    {
      title: 'Tailored Solutions',
      desc: "Understand your goals, business context, and organization-wide skill gaps.",
      icon: HiLightBulb,
      position: 'top',
    },
    {
      title: 'Innovative Framework',
      desc: 'Structured learning paths designed to drive practical, measurable outcomes.',
      icon: HiRefresh,
      position: 'bottom',
    },
    {
      title: 'Expert Guidance',
      desc: 'Learn from real-world practitioners who turn strategy into execution.',
      icon: HiUserGroup,
      position: 'top',
    },
    {
      title: 'Advanced Technology',
      desc: 'Modern platforms enable a smooth, scalable learning experience.',
      icon: HiChip,
      position: 'bottom',
    },
    {
      title: 'Diverse Offerings',
      desc: 'Programs built for different industries, roles, and emerging capability areas.',
      icon: HiArrowsExpand,
      position: 'top',
    },
    {
      title: 'Flexible Delivery',
      desc: 'Online and offline formats fit your teams, timelines, and training needs.',
      icon: HiCube,
      position: 'bottom',
    },
    {
      title: 'Proven Impact',
      desc: 'Measure progress and outcomes that matter to your business.',
      icon: HiBadgeCheck,
      position: 'top',
    },
  ] as const

  return (
    <section id="edge" className="overflow-hidden bg-white py-12 md:py-24">
      <div className="mx-auto max-w-[1480px] px-4 md:px-8 xl:px-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-dark md:text-4xl">
            The <span className="text-blue-600">Accredian Edge</span>
          </h2>
          <p className="mt-2 text-sm text-gray-500 md:text-base">
            Key Aspects of <span className="font-medium text-blue-600">Our Strategic Training</span>
          </p>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-500/80 md:mt-8 md:text-xs">
            How we deliver results
          </p>
        </div>

        {/* Unified Timeline Container */}
        <div className="relative mt-12 md:mt-24">
          {/* Mobile Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-blue-400/30 via-blue-400 to-blue-400/30 md:hidden" />
          
          {/* Desktop Horizontal Line */}
          <div className="absolute top-1/2 hidden h-[2px] w-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 md:block" />

          {/* Features Wrapper */}
          <div className="flex flex-col gap-10 md:grid md:grid-cols-7 md:gap-4 lg:gap-10">
            {features.map((feature, index) => {
              const Icon = feature.icon
              const isTop = feature.position === 'top'

              return (
                <div key={feature.title} className="group relative">
                  {/* Mobile Layout */}
                  <div className="flex items-start gap-6 md:hidden">
                    {/* Icon Column */}
                    <div className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    
                    {/* Content Column */}
                    <div className="pt-1">
                      <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-500">
                        {feature.desc}
                      </p>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden md:block">
                    <div className="relative h-[460px]">
                      {isTop ? (
                        <div className="absolute left-1/2 top-6 w-[180px] -translate-x-1/2 text-center lg:w-[200px]">
                          <div className="mx-auto">
                            <h3 className="text-base font-semibold text-gray-900 lg:text-lg">{feature.title}</h3>
                            <p className="mx-auto mt-2 text-xs leading-relaxed text-gray-500 lg:text-sm">{feature.desc}</p>
                          </div>
                          <div className="mb-2 mt-6 flex flex-col items-center">
                            <div className="mb-2 h-3 w-3 rounded-full bg-blue-500" />
                            <div className="h-16 w-[2px] bg-gradient-to-b from-blue-400 to-blue-600" />
                          </div>
                        </div>
                      ) : null}

                      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-white">
                        <div className="relative flex items-center justify-center">
                          <div className="absolute h-20 w-20 rounded-full border-2 border-dashed border-gray-300 opacity-55 lg:h-24 lg:w-24" />
                          <div className="relative z-10 flex items-center justify-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-blue-400 bg-white shadow-md transition duration-300 group-hover:scale-110 group-hover:border-blue-500 group-hover:shadow-xl lg:h-[88px] lg:w-[88px]">
                              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 lg:h-16 lg:w-16">
                                <Icon className="h-5 w-5 lg:h-6 lg:w-6" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {index < features.length - 1 ? (
                        <div className="absolute -right-2 top-1/2 z-10 flex -translate-y-1/2 items-center opacity-40 lg:-right-5">
                          <div className="h-[2px] w-4 bg-gray-300 lg:w-6" />
                          <div className="h-2 w-2 rotate-45 border-r-2 border-t-2 border-gray-300" />
                        </div>
                      ) : null}

                      {!isTop ? (
                        <div className="absolute bottom-6 left-1/2 w-[180px] -translate-x-1/2 text-center lg:w-[200px]">
                          <div className="flex flex-col items-center">
                            <div className="h-16 w-[2px] bg-gradient-to-b from-blue-400 to-blue-600" />
                            <div className="mb-2 h-3 w-3 rounded-full bg-blue-500" />
                          </div>
                          <div className="mt-6">
                            <h3 className="text-base font-semibold text-gray-900 lg:text-lg">{feature.title}</h3>
                            <p className="mx-auto mt-2 text-xs leading-relaxed text-gray-500 lg:text-sm">{feature.desc}</p>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
