import { TextField } from '@mui/material'

export default function Input({
  label,
  name,
  type = 'text',
  size = 'small',
  fullWidth = true,
  ...props
}) {
  const id = props.id ?? (name ? `input-${name}` : undefined)

  return (
    <TextField
      id={id}
      name={name}
      label={label}
      type={type}
      size={size}
      fullWidth={fullWidth}
      {...props}
    />
  )
}
