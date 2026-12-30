import { Typography } from '@mui/material'
import preview from '../../../../.storybook/preview.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'

const meta = preview.meta({
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Картка',
    children: (
      <Typography variant="body2" color="text.secondary">
        Довільний вміст картки.
      </Typography>
    ),
  },
})

export default meta

export const Outlined = meta.story({})

export const Elevated = meta.story({
  args: { variant: 'elevation', elevation: 2 },
})

export const WithActions = meta.story({
  args: {
    subtitle: 'Підзаголовок',
    actions: (
      <Button variant="secondary" size="small">
        Дія
      </Button>
    ),
  },
})

export const WithoutHeader = meta.story({
  args: { title: undefined },
})
