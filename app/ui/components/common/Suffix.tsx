export interface SuffixProps {
  text?: string
}

export const Suffix: React.FC<SuffixProps> = ({ text }) => {
  if (text)
    return (
      <div className="inline-block rounded-r border-2 border-primary bg-primary text-primary-foreground p-1">
        {text}
      </div>
    )
  return null
}
