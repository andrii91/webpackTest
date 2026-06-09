// Thin REST client. Uses the public REST Countries API as a stand-in
// "destinations" source — no API key required.
const BASE_URL = 'https://restcountries.com/v3.1';

/** Our internal destination model. */
export interface Destination {
  id: string;
  name: string;
  region: string;
  capital: string;
  population: number;
  flag: string;
  flagAlt: string;
}

/** Subset of the raw REST Countries record we rely on. */
interface RawCountry {
  cca3: string;
  name?: { common?: string };
  region?: string;
  capital?: string[];
  population?: number;
  flags?: { png?: string; svg?: string; alt?: string };
}

/** Low-level GET helper with error handling. */
const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${path}`);
  }

  return response.json() as Promise<T>;
};

/** Map a raw REST Countries record to our destination model. */
export const mapDestination = (raw: RawCountry): Destination => {
  return {
    id: raw.cca3,
    name: raw.name?.common ?? 'Unknown',
    region: raw.region ?? '—',
    capital: Array.isArray(raw.capital) ? raw.capital[0] : '—',
    population: raw.population ?? 0,
    flag: raw.flags?.png ?? raw.flags?.svg ?? '',
    flagAlt: raw.flags?.alt ?? `Flag of ${raw.name?.common ?? ''}`,
  };
};

/** Fetch destinations, optionally filtered by a name query. */
export const fetchDestinations = async (query = ''): Promise<Destination[]> => {
  const fields = 'name,capital,region,population,flags,cca3';
  const path = query.trim()
    ? `/name/${encodeURIComponent(query.trim())}?fields=${fields}`
    : `/region/europe?fields=${fields}`;

  try {
    const data = await request<RawCountry[]>(path);
    return data.map(mapDestination);
  } catch (error: unknown) {
    // A 404 from /name simply means "no matches" — treat as empty, not an error.
    if (error instanceof Error && error.message.includes('404')) return [];
    throw error;
  }
};
