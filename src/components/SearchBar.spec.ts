import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import SearchBar from '@/components/SearchBar.vue';
import { i18n } from '@/i18n';

const mountBar = () => mount(SearchBar, { global: { plugins: [i18n] } });

describe('SearchBar', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('debounces search as the user types, emitting only the latest value', async () => {
    const wrapper = mountBar();
    const input = wrapper.get('[data-testid="search-input"]');

    await input.setValue('sp');
    await input.setValue('spain');

    // Nothing emitted before the debounce window elapses.
    expect(wrapper.emitted('search')).toBeUndefined();

    vi.advanceTimersByTime(400);
    await wrapper.vm.$nextTick();

    const emitted = wrapper.emitted('search');
    expect(emitted).toHaveLength(1);
    expect(emitted?.[0]).toEqual(['spain']);
  });

  it('emits immediately on submit', async () => {
    const wrapper = mountBar();
    await wrapper.get('[data-testid="search-input"]').setValue('italy');

    await wrapper.get('form').trigger('submit');

    expect(wrapper.emitted('search')?.at(-1)).toEqual(['italy']);
  });
});
