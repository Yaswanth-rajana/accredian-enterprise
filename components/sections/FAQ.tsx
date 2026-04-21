'use client'
import { useState } from 'react'
import { HiChevronDown } from 'react-icons/hi'
import { Button } from '@/components/ui/Button'

export function FAQ() {
  const [activeTab, setActiveTab] = useState('course')
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  
  const faqs = {
    course: [
      { q: "What types of training programs do you offer?", a: "We offer comprehensive programs in leadership, technology, data science, fintech, and digital transformation." },
      { q: "How long are the programs?", a: "Programs range from 2-day workshops to 6-month deep-dive certifications." }
    ],
    delivery: [
      { q: "Are programs delivered online or in-person?", a: "We offer flexible delivery options including virtual, on-site, and hybrid models." },
      { q: "Can programs be customized?", a: "Yes, all programs are 100% customizable to your organization's needs." }
    ],
    misc: [
      { q: "Do you provide certificates?", a: "Yes, participants receive industry-recognized certificates upon completion." },
      { q: "What is the class size?", a: "We maintain small class sizes for personalized attention." }
    ]
  }
  
  const currentFaqs = faqs[activeTab as keyof typeof faqs]
  
  return (
    <section className="py-16 bg-background">
      <div className="max-w-container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </div>
        
        <div className="grid gap-12 md:grid-cols-4 md:gap-14">
          {/* Tabs */}
          <div className="space-y-4">
            {[
              { id: 'course', label: 'About the Course' },
              { id: 'delivery', label: 'About the Delivery' },
              { id: 'misc', label: 'Miscellaneous' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full rounded-lg border px-7 py-3.5 text-center transition-all duration-300 ${
                  activeTab === tab.id 
                    ? 'border-primary/60 bg-primary/[0.04] text-primary shadow-sm' 
                    : 'border-slate-400/80 bg-white text-slate-600 hover:border-slate-500'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          {/* Questions */}
          <div className="md:col-span-3 md:pl-4">
            <div className="space-y-7">
              {currentFaqs.map((faq, index) => (
                <div key={index} className="border-b border-slate-200/50 pb-6">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex w-full items-center justify-between py-1 text-left font-medium text-slate-800"
                  >
                    {faq.q}
                    <HiChevronDown
                      className={`h-[14px] w-[14px] text-slate-400 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-3 text-sm leading-6 text-slate-500">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 flex justify-center">
          <Button variant="primary" className="px-8 shadow-[0_8px_20px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(37,99,235,0.32)]">
            Enquire Now
          </Button>
        </div>
      </div>
    </section>
  )
}