import {
  HiOutlineChartBar,
  HiOutlineChip,
  HiOutlineCog,
  HiOutlineCreditCard,
  HiOutlineGlobe,
  HiOutlineLightBulb,
  HiOutlineUserGroup,
} from 'react-icons/hi'

export function DomainExpertise() {
  const domains = [
    { title: 'Product & Innovation Hub', icon: HiOutlineLightBulb },
    { title: 'Gen-AI Mastery', icon: HiOutlineChip },
    { title: 'Leadership Elevation', icon: HiOutlineUserGroup },
    { title: 'Tech & Data Insights', icon: HiOutlineChartBar },
    { title: 'Operations Excellence', icon: HiOutlineCog },
    { title: 'Digital Enterprise', icon: HiOutlineGlobe },
    { title: 'Fintech Innovation Lab', icon: HiOutlineCreditCard },
  ]

  const mainDomains = domains.slice(0, 6)
  const featuredDomain = domains[6]

  return (
    <section className="bg-white py-12 md:py-20 text-center">
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-16">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-text-dark">
            Our <span className="text-blue-600">Domain Expertise</span>
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-500">Specialized Programs Designed to Fuel Innovation</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mainDomains.map((domain) => {
            const Icon = domain.icon

            return (
              <div
                key={domain.title}
                className="flex w-full flex-col items-center rounded-2xl border border-blue-50 bg-white p-8 text-center shadow-sm transition-all hover:shadow-md hover:border-blue-100"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>

                <p className="font-bold text-gray-900 md:text-lg">{domain.title}</p>
              </div>
            )
          })}

          <div className="flex justify-center md:col-span-2 lg:col-span-3">
            <div className="flex w-full flex-col items-center rounded-2xl border border-blue-50 bg-white p-8 text-center shadow-sm transition-all hover:shadow-md hover:border-blue-100 md:max-w-[320px]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                <featuredDomain.icon className="h-6 w-6 text-blue-600" />
              </div>

              <p className="font-bold text-gray-900 md:text-lg">{featuredDomain.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
