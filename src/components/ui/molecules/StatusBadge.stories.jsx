import { Stack } from '@mui/material'
import preview from '../../../../.storybook/preview.jsx'
import StatusBadge from './StatusBadge.jsx'

const meta = preview.meta({
  component: StatusBadge,
  tags: ['autodocs'],
  args: {
    status: 'Go',
  },
})

export default meta

export const Go = meta.story({})

export const Success = meta.story({
  args: { status: 'Success' },
})

export const Tbd = meta.story({
  args: { status: 'TBD' },
})

export const Hold = meta.story({
  args: { status: 'Hold' },
})

export const Failure = meta.story({
  args: { status: 'Failure' },
})

export const PartialFailure = meta.story({
  args: { status: 'Partial Failure' },
})

export const InFlight = meta.story({
  args: { status: 'In Flight' },
})

export const AllStatuses = meta.story({
  render: () => (
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
      {[
        'Go',
        'Success',
        'TBD',
        'Hold',
        'Failure',
        'Partial Failure',
        'In Flight',
      ].map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </Stack>
  ),
})
