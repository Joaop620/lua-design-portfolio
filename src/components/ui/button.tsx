import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
export const Button: React.FC<Props> = ({ className = '', ...props }) => (
  <button {...props} className={`inline-flex items-center justify-center px-4 py-2 font-medium rounded-md ${className}`} />
)
export default Button
