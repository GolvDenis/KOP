import { Typography } from '@mui/material'
import Card from '../atoms/Card.jsx'

export default function KpiCard({ title, value, caption }) {
  return (
    <Card component="article" title={title}>
      <Typography variant="h3" component="p" sx={{ lineHeight: 1.1 }}>
        {value}
      </Typography>
      {caption && (
        <Typography variant="body2" color="text.secondary">
          {caption}
        </Typography>
      )}
    </Card>
  )
}
