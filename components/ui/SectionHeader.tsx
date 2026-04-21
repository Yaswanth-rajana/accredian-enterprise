interface SectionHeaderProps {
  title: string
  highlighted?: string
  subtitle?: string
}

export function SectionHeader({ title, highlighted, subtitle }: SectionHeaderProps) {
  const parts = highlighted ? title.split(highlighted) : [title]
  
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold">
        {parts[0]}
        {highlighted && <span className="text-primary">{highlighted}</span>}
        {parts[1]}
      </h2>
      {subtitle && (
        <p className="text-text-light mt-3 text-lg">{subtitle}</p>
      )}
    </div>
  )
}