'use client'

import { useMemo, useState } from 'react'

export function Testimonials() {
  const testimonials = [
    {
      company: 'ADP',
      logoStyle: 'wordmark' as const,
      quote: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication.",
    },
    {
      company: 'Bayer',
      logoStyle: 'circle' as const,
      quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded.",
    },
    {
      company: 'Amazon',
      logoStyle: 'wordmark' as const,
      quote: "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense.",
    }
  ]

  const [activeSlide, setActiveSlide] = useState(0)
  const slideCount = Math.max(testimonials.length - 1, 1)

  const visibleTestimonials = useMemo(
    () => testimonials.slice(activeSlide, activeSlide + 2),
    [activeSlide]
  )

  function renderLogo(company: string, logoStyle: 'wordmark' | 'circle') {
    if (logoStyle === 'wordmark') {
      return <p className="text-xl font-bold tracking-tight text-red-600/90">{company}</p>
    }

    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-green-300/80 text-[9px] font-semibold uppercase tracking-wide text-green-700/90">
        {company}
      </div>
    )
  }

  return (
    <section className="bg-background py-16" id="testimonials">
      <div className="max-w-container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Testimonials from Our <span className="text-primary">Partners</span>
          </h2>
          <p className="text-text-light mt-3">What Our Clients Are Saying</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
          {visibleTestimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.company}-${index}`}
              className="flex min-h-[260px] flex-col rounded-xl border border-border/50 bg-white p-9 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <div className="mb-6">{renderLogo(testimonial.company, testimonial.logoStyle)}</div>
              <p className="max-w-[48ch] text-base leading-8 text-text-dark/85">"{testimonial.quote}"</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {Array.from({ length: slideCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                index === activeSlide ? 'bg-primary' : 'bg-border'
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`View testimonial set ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}