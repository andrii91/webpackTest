import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useDestinations } from '@/composables/destinations';
import { fetchDestinations, type Destination } from '@/services/api';

vi.mock('@/services/api', () => ({
  fetchDestinations: vi.fn(),
}));

const mockedFetch = vi.mocked(fetchDestinations);

const sample: Destination[] = [
  {
    id: 'ESP',
    name: 'Spain',
    region: 'Europe',
    capital: 'Madrid',
    population: 47_000_000,
    flag: '',
    flagAlt: '',
  },
];

describe('useDestinations', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads destinations and clears the loading flag', async () => {
    mockedFetch.mockResolvedValueOnce(sample);
    const { destinations, isLoading, load } = useDestinations();

    const pending = load();
    expect(isLoading.value).toBe(true);

    await pending;

    expect(isLoading.value).toBe(false);
    expect(destinations.value).toEqual(sample);
  });

  it('forwards the search query to the API', async () => {
    mockedFetch.mockResolvedValueOnce([]);
    const { load } = useDestinations();

    await load('italy');

    expect(mockedFetch).toHaveBeenCalledWith('italy');
  });

  it('captures errors and resets the list', async () => {
    mockedFetch.mockRejectedValueOnce(new Error('network down'));
    const { destinations, error, load } = useDestinations();

    await load();

    expect(error.value).toBe('network down');
    expect(destinations.value).toEqual([]);
  });

  it('reports empty state only after a successful empty load', async () => {
    mockedFetch.mockResolvedValueOnce([]);
    const { isEmpty, load } = useDestinations();

    await load('zzz');

    expect(isEmpty.value).toBe(true);
  });
});
