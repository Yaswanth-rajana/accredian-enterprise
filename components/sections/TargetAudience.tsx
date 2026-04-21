import Image from 'next/image'
import {
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineUser,
  HiOutlineUserGroup,
} from 'react-icons/hi'

export function TargetAudience() {
  const audiences = [
    {
      title: 'Tech Professionals',
      desc: 'Enhance expertise, embrace tech, drive innovation.',
      icon: HiOutlineBriefcase,
    },
    {
      title: 'Non-Tech Professionals',
      desc: 'Adapt digitally, collaborate in tech environments.',
      icon: HiOutlineUserGroup,
    },
    {
      title: 'Emerging Professionals',
      desc: 'Develop powerful skills for rapid career growth.',
      icon: HiOutlineAcademicCap,
    },
    {
      title: 'Senior Professionals',
      desc: 'Strengthen leadership, enhance strategic decisions.',
      icon: HiOutlineUser,
    },
  ]

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-16">
        <div className="rounded-2xl md:rounded-[32px] bg-[#2F6FD6] px-6 py-12 md:px-12 md:py-16 shadow-2xl shadow-blue-200">
          <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
            <div className="flex w-full flex-col justify-center md:w-1/2">
              <div>
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-white/70">Who Should Join?</p>
                <h2 className="text-2xl md:text-4xl font-bold leading-tight text-white lg:text-5xl">
                  Strategic Skill Enhancement
                </h2>
              </div>

              <div className="mt-10 flex justify-center md:justify-start">
                <Image
                  src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
                  alt="Professionals collaborating on strategic skill development"
                  width={400}
                  height={300}
                  className="w-full max-w-[320px] object-contain drop-shadow-2xl"
                  priority
                />
              </div>

              <div className="mt-6 text-sm text-blue-100 md:text-base">
                Designed for professionals at every stage of their career journey.
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:w-1/2">
              {audiences.map((audience) => {
                const Icon = audience.icon

                return (
                  <div key={audience.title} className="group">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-white group-hover:text-blue-600">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mb-2 text-lg font-bold text-white md:text-xl">{audience.title}</h3>

                    <p className="max-w-[240px] text-sm leading-relaxed text-blue-100 md:text-base">{audience.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
