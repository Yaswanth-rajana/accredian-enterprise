export function TrackRecord() {
  const stats = [
    { number: '10K+', label: 'Professionals Trained For Exceptional Career Success' },
    { number: '200+', label: 'Sessions Delivered With Unmatched Learning Excellence' },
    { number: '5K+', label: 'Active Learners Engaged In Dynamic Courses' },
  ]

  return (
    <section className="bg-background py-14">
      <div className="mx-auto max-w-container px-4">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-text-dark">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="mt-3 text-gray-500">
            The Numbers Behind <span className="text-blue-600 font-medium">Our Success</span>
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-10 md:flex-row md:gap-10">
          {stats.map((stat, index) => (
            <div key={stat.number} className="contents">
              <div className="text-center">
                <div className="inline-block rounded-full bg-blue-100 px-4 py-2 text-base font-semibold text-blue-600">
                  {stat.number}
                </div>
                <p className="mx-auto mt-3 max-w-[220px] text-sm font-medium leading-relaxed text-text-dark">
                  {stat.label}
                </p>
              </div>

              {index < stats.length - 1 ? (
                <div className="hidden h-16 w-px bg-gray-200 md:block" aria-hidden="true" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
