import { MenuItem, TextField } from '@mui/material'

export default function Select({
  label,
  name,
  options = [],
  placeholder,
  size = 'small',
  fullWidth = true,
  ...props
}) {
  const id = props.id ?? (name ? `select-${name}` : undefined)
  const { slotProps, ...rest } = props

  return (
    <TextField
      id={id}
      select
      name={name}
      label={label}
      size={size}
      fullWidth={fullWidth}
      {...rest}
      slotProps={{
        ...slotProps,
        select: {
          displayEmpty: Boolean(placeholder),
          renderValue: placeholder
            ? (value) => value || placeholder
            : undefined,
          ...slotProps?.select,
        },
      }}
    >
      {placeholder && <MenuItem value="">{placeholder}</MenuItem>}
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  )
}
