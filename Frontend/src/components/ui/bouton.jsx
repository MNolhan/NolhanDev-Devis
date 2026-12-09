export default function Bouton({
  as: Component = 'button',
  className = '',
  children,
  variant,
  ...props
}) {
  return (
    <Component className={`btn btn--${variant} ${className}`} {...props}>
      {children}
    </Component>
  )
}
