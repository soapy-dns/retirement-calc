interface CardProps {
  children: React.ReactNode
}

export const Card: React.FC<CardProps> = ({ children }) => {
  return <div className={`mb-8 border bg-gray-50 p-6 shadow-lg`}>{children} </div>
}
