const BASE_URL = 'https://ll.thespacedevs.com/2.2.0'
const TABLE_LIMIT = 30

async function getJson(url, signal) {
  const response = await fetch(url, { signal })

  if (response.status === 429) {
    throw new Error('rate-limit')
  }

  if (!response.ok) {
    throw new Error(`http-${response.status}`)
  }

  return response.json()
}

export async function fetchLaunches(filters = {}, { signal } = {}) {
  const params = buildLaunchParams(filters)
  const data = await getJson(`${BASE_URL}/launch/?${params}`, signal)

  return {
    items: (data.results ?? []).map(normalizeLaunch),
    totalCount: data.count ?? 0,
  }
}

export async function fetchLaunchById(id, { signal } = {}) {
  const raw = await getJson(
    `${BASE_URL}/launch/${encodeURIComponent(id)}/`,
    signal,
  )

  return normalizeLaunchDetails(raw)
}

function buildLaunchParams({
  search = '',
  agency = '',
  status = '',
  dateFrom = '',
  dateTo = '',
} = {}) {
  const now = new Date()
  const from = dateFrom ? new Date(`${dateFrom}T00:00:00`) : now
  const netGte = from > now ? from : now

  const params = new URLSearchParams({
    net__gte: netGte.toISOString(),
    ordering: 'net',
    limit: String(TABLE_LIMIT),
  })

  if (search.trim()) params.set('search', search.trim())
  if (agency) params.set('lsp__name', agency)
  if (status) params.set('status', status)
  if (dateTo) {
    params.set('net__lte', new Date(`${dateTo}T23:59:59.999`).toISOString())
  }

  return params
}

function normalizeLaunch(raw) {
  return {
    id: raw.id,
    name: raw.mission?.name ?? raw.name,
    agency: raw.launch_service_provider?.name ?? 'Невідома агенція',
    rocket: raw.rocket?.configuration?.name ?? '—',
    pad: raw.pad?.name ?? '—',
    status: raw.status?.abbrev ?? '—',
    net: raw.net,
  }
}

function getCountryName(country) {
  if (Array.isArray(country)) {
    const names = country.map((item) => item?.name).filter(Boolean)
    return names.length > 0 ? names.join(', ') : '—'
  }

  return country?.name ?? '—'
}

function normalizeLaunchDetails(raw) {
  return {
    ...normalizeLaunch(raw),
    description: raw.mission?.description || 'Опис місії відсутній.',
    missionType: raw.mission?.type ?? '—',
    orbit: raw.mission?.orbit?.name ?? '—',
    rocketFamily: raw.rocket?.configuration?.family ?? '—',
    rocketFullName:
      raw.rocket?.configuration?.full_name ??
      raw.rocket?.configuration?.name ??
      '—',
    padLocation: raw.pad?.location?.name ?? '—',
    padCountry: getCountryName(raw.pad?.location?.country),
    agencyType: raw.launch_service_provider?.type ?? '—',
    agencyCountry: getCountryName(raw.launch_service_provider?.country),
    statusName: raw.status?.name ?? raw.status?.abbrev ?? '—',
    statusDescription: raw.status?.description ?? '',
    windowStart: raw.window_start,
    windowEnd: raw.window_end,
    probability: raw.probability,
    imageUrl: raw.image?.image_url ?? raw.image?.thumbnail_url ?? null,
    infoUrl: raw.infoURLs?.[0]?.url ?? null,
  }
}
