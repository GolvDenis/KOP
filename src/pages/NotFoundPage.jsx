import { Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import Button from '../components/ui/atoms/Button.jsx'
import Card from '../components/ui/atoms/Card.jsx'

export default function NotFoundPage() {
  return (
    <Card>
      <Stack spacing={1.5} alignItems="flex-start">
        <Typography variant="h5" component="h2">
          Сторінку не знайдено
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Такої сторінки немає в застосунку.
        </Typography>
        <Button component={Link} to="/" variant="secondary" size="small">
          ← Назад до списку
        </Button>
      </Stack>
    </Card>
  )
}
