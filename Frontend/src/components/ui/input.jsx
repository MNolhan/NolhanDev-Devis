export default function Input({ 
    label,
    type = 'text', 
    placeholder, 
    ...props }
) {
  return (
    <div className="input">
        <label className="input__label">
            {label}
        </label>
        <input type={type} className="input__field" placeholder={placeholder} {...props} />
    </div>
  )
}