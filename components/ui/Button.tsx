import { cn } from "@/utils/cn"

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
}

export function Button({ children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-700',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    outline: 'border-2 border-primary text-primary hover:bg-blue-50'
  }
  
  return (
    <button
      className={cn(
        'px-6 py-3 rounded-lg font-semibold transition-all duration-200',
        variants[variant],
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  )
}