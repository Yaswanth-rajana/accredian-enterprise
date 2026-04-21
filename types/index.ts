export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
}

export interface CardProps {
  children: React.ReactNode
  className?: string
  title?: string
  icon?: React.ReactNode
}

export interface StatCard {
  number: string
  label: string
  icon?: string
}

export interface Testimonial {
  quote: string
  author: string
  role?: string
  company?: string
}