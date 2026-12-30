import Badge from '../atoms/Badge.jsx'
import { getStatusTone } from '../../../constants/launchStatus.js'

const TONE_MAP = {
  go: 'success',
  success: 'success',
  hold: 'warning',
  partial: 'warning',
  failure: 'danger',
  flight: 'info',
  tbd: 'neutral',
  default: 'neutral',
}

export default function StatusBadge({
  status,
  variant = 'outlined',
  size = 'small',
}) {
  const tone = TONE_MAP[getStatusTone(status)] ?? 'neutral'

  return <Badge label={status} tone={tone} variant={variant} size={size} />
}
