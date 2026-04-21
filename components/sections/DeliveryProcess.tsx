export function DeliveryProcess() {
  const steps = [
    { number: '01', title: 'Skill Gap Analysis', desc: "Assess your team's current capabilities and map learning priorities." },
    { number: '02', title: 'Customized Training Plan', desc: 'Build a tailored curriculum aligned with business goals and role-specific outcomes.' },
    { number: '03', title: 'Flexible Program Delivery', desc: 'Deliver through online, in-person, or hybrid formats with measurable progress tracking.' }
  ]

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-16">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="text-2xl font-bold md:text-4xl">
            How We Deliver <span className="text-primary italic">Results That Matter</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-text-light">A Structured Three-Step Approach to Skill Development</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={index}
              className="relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/50 p-10 text-left transition-all hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 group"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-primary/20 transition-all group-hover:bg-primary group-hover:w-2" />
              <span className="mb-6 block text-6xl font-black text-slate-200/50 group-hover:text-primary/10 transition-colors">{step.number}</span>
              <h3 className="mb-4 text-xl font-bold text-text-dark md:text-2xl">{step.title}</h3>
              <p className="text-sm leading-relaxed text-text-light/85 md:text-base">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}