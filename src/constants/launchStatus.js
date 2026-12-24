export const STATUS_TONES = {
  Go: 'go',
  Success: 'success',
  TBD: 'tbd',
  Hold: 'hold',
  Failure: 'failure',
  'Partial Failure': 'partial',
  'In Flight': 'flight',
}

export function getStatusTone(status) {
  return STATUS_TONES[status] ?? 'default'
}
