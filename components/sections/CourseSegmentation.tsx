import Image from 'next/image'

export function CourseSegmentation() {
  const courses = [
    {
      title: 'Program Specific',
      desc: 'Certificate, Executive, Post Graduate Certificate',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    },
    {
      title: 'Industry Specific',
      desc: 'IT, Healthcare, Retail, Finance, Education, Manufacturing',
      image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80',
    },
    {
      title: 'Topic Specific',
      desc: 'Machine Learning, Design, Analytics, Cybersecurity, Cloud',
      image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
    },
    {
      title: 'Level Specific',
      desc: 'Senior Leadership, Mid-Career Professionals, Freshers',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    },
  ]

  return (
    <section className="bg-slate-50/50 py-12 md:py-20 text-center">
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-16">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold leading-tight text-text-dark">
            Tailored <span className="text-blue-600">Course Segmentation</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-500">
            Explore <span className="font-medium text-blue-600">Custom-fit Courses</span>{' '}
            Designed to Address Every Professional Focus
          </p>
        </div>

        <div className="mt-12">
          <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <div
                key={course.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={400}
                    height={250}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6 text-left">
                  <h3 className="text-lg font-bold text-blue-600">{course.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">{course.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
