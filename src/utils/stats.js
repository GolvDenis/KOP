const UNKNOWN_AGENCY = 'Невідома агенція'

export function getLaunchesByAgency(launches) {
  const counts = new Map()

  for (const launch of launches) {
    const agency = launch.agency || UNKNOWN_AGENCY
    counts.set(agency, (counts.get(agency) ?? 0) + 1)
  }

  return [...counts.entries()]
    .map(([agency, count]) => ({ agency, count }))
    .sort(
      (a, b) => b.count - a.count || a.agency.localeCompare(b.agency, 'uk'),
    )
}
