export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost'
  const sizeClass = size === 'lg' ? 'btn-lg' : ''
  return (
    <button className={`btn ${variantClass} ${sizeClass} ${className}`} {...props}>
      {children}
    </button>
  )
}
