import { Box, Stack } from '@mui/material'
import preview from '../../../../.storybook/preview.jsx'
import DetailRow from './DetailRow.jsx'

const meta = preview.meta({
  component: DetailRow,
  tags: ['autodocs'],
  args: {
    label: 'Агенція',
    value: 'SpaceX',
  },
  render: (args) => (
    <Box component="dl" sx={{ m: 0 }}>
      <DetailRow {...args} />
    </Box>
  ),
})

export default meta

export const Default = meta.story({})

export const EmptyValue = meta.story({
  args: { value: '' },
})

export const DetailList = meta.story({
  render: () => (
    <Stack component="dl" spacing={0} sx={{ m: 0 }}>
      <DetailRow label="Ракета" value="Falcon 9 Block 5" />
      <DetailRow label="Майданчик" value="Kennedy Space Center LC-39A" />
      <DetailRow label="Країна" value="" />
    </Stack>
  ),
})
