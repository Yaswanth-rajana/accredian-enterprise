import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter, FiYoutube } from 'react-icons/fi'

export function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12 md:py-20">
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-16">
        {/* Top Bar */}
        <div className="flex flex-col gap-8 border-b border-slate-200 pb-12 md:flex-row md:items-center md:justify-between">
          <div>
            <Image 
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
              alt="Accredian Logo"
              width={140}
              height={36}
              className="h-9 w-auto object-contain"
            />
            <div className="mt-6 flex items-center gap-4">
              {[FiFacebook, FiLinkedin, FiTwitter, FiInstagram, FiYoutube].map((Icon, index) => (
                <span
                  key={index}
                  className="cursor-pointer text-slate-400 transition hover:text-primary"
                >
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </span>
              ))}
            </div>
          </div>

          <div className="text-left md:text-right">
            <Button variant="primary" className="px-6 py-3 shadow-[0_8px_18px_rgba(37,99,235,0.24)] transition-all hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_12px_24px_rgba(37,99,235,0.32)]">
              Enquire Now
            </Button>
            <p className="mt-3 text-sm text-slate-500 md:text-base">Speak with our Advisor</p>
          </div>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 gap-12 border-b border-slate-200 py-12 md:grid-cols-2 md:gap-24">
          <div>
            <h4 className="mb-6 font-semibold text-slate-900 md:text-lg">Accredian</h4>
            <ul className="space-y-3 text-sm font-normal leading-6 text-slate-500 md:text-base">
              <li>
                <Link href="#" className="transition-colors hover:text-primary">About</Link>
              </li>
              <li>
                <Link href="#" className="transition-colors hover:text-primary">Blog</Link>
              </li>
              <li>
                <Link href="#" className="transition-colors hover:text-primary">Why Accredian</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-semibold text-slate-900 md:text-lg">Contact Us</h4>
            <ul className="space-y-3 text-sm font-normal leading-6 text-slate-500 md:text-base">
              <li className="flex items-center gap-2">
                <span className="font-medium text-slate-700">Email:</span> enterprise@accredian.com
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium text-slate-700">Address:</span>
                <span>2nd Floor, 17th Cross, Sector 3, HSR Layout, Bengaluru, Karnataka 560102</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-xs text-slate-400 md:text-sm">
          <p>&copy; {new Date().getFullYear()} Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}