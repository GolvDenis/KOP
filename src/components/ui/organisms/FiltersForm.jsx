import { Box, Stack, Typography } from '@mui/material'
import { STATUS_OPTIONS } from '../../../constants/launchFilters.js'
import Button from '../atoms/Button.jsx'
import Card from '../atoms/Card.jsx'
import Input from '../atoms/Input.jsx'
import Select from '../atoms/Select.jsx'

export default function FiltersForm({
  filters,
  agencyOptions = [],
  isRefreshing = false,
  onChange,
  onReset,
}) {
  function handleChange(event) {
    onChange?.(event.target.name, event.target.value)
  }

  const agencySelectOptions = agencyOptions.map((agency) => ({
    value: agency,
    label: agency,
  }))

  return (
    <Card
      title="Фільтри"
      actions={
        <Stack direction="row" spacing={1} alignItems="center">
          {isRefreshing && (
            <Typography variant="caption" color="text.secondary">
              Оновлення…
            </Typography>
          )}
          <Button variant="secondary" size="small" onClick={onReset}>
            Скинути
          </Button>
        </Stack>
      }
    >
      <Box
        component="form"
        onSubmit={(event) => event.preventDefault()}
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(5, minmax(0, 1fr))',
          },
          gap: 1.5,
        }}
      >
        <Input
          name="search"
          label="Пошук"
          type="search"
          placeholder="Назва місії, ракети, агенції"
          value={filters.search}
          onChange={handleChange}
        />

        <Select
          name="agency"
          label="Агенція"
          placeholder="Усі агенції"
          options={agencySelectOptions}
          value={filters.agency}
          onChange={handleChange}
        />

        <Select
          name="status"
          label="Статус"
          placeholder="Усі статуси"
          options={STATUS_OPTIONS}
          value={filters.status}
          onChange={handleChange}
        />

        <Input
          name="dateFrom"
          label="Дата від"
          type="date"
          slotProps={{ inputLabel: { shrink: true } }}
          value={filters.dateFrom}
          onChange={handleChange}
        />

        <Input
          name="dateTo"
          label="Дата до"
          type="date"
          slotProps={{ inputLabel: { shrink: true } }}
          value={filters.dateTo}
          onChange={handleChange}
        />
      </Box>
    </Card>
  )
}
