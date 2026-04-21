import { cn } from "@/utils/cn"

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div className={cn(
      'bg-white rounded-xl border border-border shadow-sm',
      hover && 'transition-all duration-300 hover:shadow-md',
      className
    )}>
      {children}
    </div>
  )
}