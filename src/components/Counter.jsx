import { Stack, Typography } from '@mui/material'
import { useState } from 'react'
import Button from './ui/atoms/Button.jsx'
import Card from './ui/atoms/Card.jsx'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <Card component="section" title="Обрані місії">
      <Typography variant="h3" component="p" sx={{ textAlign: 'center' }}>
        {count}
      </Typography>
      <Stack direction="row" spacing={1} justifyContent="center" useFlexGap flexWrap="wrap">
        <Button
          aria-label="Зменшити"
          onClick={() => setCount((prev) => prev - 1)}
          disabled={count === 0}
        >
          −
        </Button>
        <Button
          aria-label="Збільшити"
          onClick={() => setCount((prev) => prev + 1)}
        >
          +
        </Button>
        <Button variant="secondary" onClick={() => setCount(0)}>
          Скинути
        </Button>
      </Stack>
    </Card>
  )
}
