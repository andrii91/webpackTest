import { ref, computed } from 'vue';
import type { Ref, ComputedRef } from 'vue';
import { fetchDestinations, type Destination } from '@/services/api';

interface UseDestinations {
  destinations: Ref<Destination[]>;
  isLoading: Ref<boolean>;
  error: Ref<string | null>;
  isEmpty: ComputedRef<boolean>;
  load: (query?: string) => Promise<void>;
}

/**
 * Encapsulates destination loading state and search.
 * Kept framework-light and side-effect-isolated so it's easy to unit test.
 */
export const useDestinations = (): UseDestinations => {
  const destinations = ref<Destination[]>([]);
  const isLoading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const isEmpty = computed((): boolean => {
    return !isLoading.value && !error.value && destinations.value.length === 0;
  });

  const load = async (query = ''): Promise<void> => {
    isLoading.value = true;
    error.value = null;

    try {
      destinations.value = await fetchDestinations(query);
    } catch (e: unknown) {
      // Caught values are typed `unknown` under strict mode — narrow before use.
      error.value = e instanceof Error ? e.message : 'Failed to load destinations';
      destinations.value = [];
    } finally {
      isLoading.value = false;
    }
  };

  return { destinations, isLoading, error, isEmpty, load };
};
