'use client'
import { useState, useEffect } from 'react'

import Image from 'next/image'

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'Stats', id: 'stats' },
  { name: 'Clients', id: 'clients' },
  { name: 'Accredian Edge', id: 'edge' },
  { name: 'CAT', id: 'cat' },
  { name: 'How It Works', id: 'how-it-works' },
  { name: 'FAQs', id: 'faqs' },
  { name: 'Testimonials', id: 'testimonials' }
]

export function Navbar() {
  const [active, setActive] = useState('Home')
  const [isOpen, setIsOpen] = useState(false)

  // Intersection Observer for scroll spy
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -40% 0px', // Adjust based on navbar height and desired trigger point
      threshold: 0
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id
          const currentLink = navLinks.find((link) => link.id === sectionId)
          if (currentLink) {
            setActive(currentLink.name)
          }
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    navLinks.forEach((link) => {
      const element = document.getElementById(link.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string, name: string) => {
    setActive(name)
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      const navbarHeight = 72
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - (navbarHeight - 2)

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
      <div className="max-w-[1760px] mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-[72px]">
          {/* Logo */}
          <div className="flex items-center">
            <Image 
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
              alt="Accredian Logo"
              width={123}
              height={32}
              priority
              className="h-8 w-auto object-contain"
            />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-5 lg:space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id, link.name)}
                className={`relative py-2 text-[13px] lg:text-sm font-medium transition-colors
                  ${active === link.name 
                    ? 'text-primary' 
                    : 'text-text-dark hover:text-primary'
                  }`}
              >
                {link.name}
                {active === link.name && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-primary"></span>
                )}
              </button>
            ))}
          </div>
          
          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-text-dark hover:text-primary transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id, link.name)}
                  className={`block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors
                    ${active === link.name 
                      ? 'bg-blue-50 text-primary' 
                      : 'text-text-dark hover:bg-gray-50'
                    }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}