import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import DestinationCard from '@/components/DestinationCard.vue';
import { i18n } from '@/i18n';
import type { Destination } from '@/services/api';

const destination: Destination = {
  id: 'FRA',
  name: 'France',
  region: 'Europe',
  capital: 'Paris',
  population: 67_500_000,
  flag: 'https://example.com/fr.png',
  flagAlt: 'Flag of France',
};

const mountCard = () =>
  mount(DestinationCard, {
    props: { destination },
    global: { plugins: [i18n] },
  });

describe('DestinationCard', () => {
  it('renders the destination name, region and capital', () => {
    const wrapper = mountCard();

    expect(wrapper.get('[data-testid="card-title"]').text()).toBe('France');
    expect(wrapper.get('[data-testid="card-region"]').text()).toBe('Europe');
    expect(wrapper.get('[data-testid="card-capital"]').text()).toBe('Paris');
  });

  it('formats the population with locale grouping', () => {
    const wrapper = mountCard();

    // Label text varies by locale; assert on the grouped number only.
    expect(wrapper.get('[data-testid="card-population"]').text()).toMatch(/67[\s  ]500[\s  ]000/);
  });

  it('lazy-loads the flag image', () => {
    const wrapper = mountCard();
    const img = wrapper.get('.destination-card__image');

    expect(img.attributes('loading')).toBe('lazy');
    expect(img.attributes('src')).toBe(destination.flag);
  });

  it('emits "select" with the destination on click', async () => {
    const wrapper = mountCard();

    await wrapper.get('[data-testid="destination-card"]').trigger('click');

    expect(wrapper.emitted('select')).toBeTruthy();
    expect(wrapper.emitted('select')?.[0]).toEqual([destination]);
  });
});
