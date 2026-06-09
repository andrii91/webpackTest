<template>
  <article class="destination-card" data-testid="destination-card" @click="onClick">
    <img
      class="destination-card__image"
      :src="destination.flag"
      :alt="destination.flagAlt"
      loading="lazy"
      decoding="async"
      width="320"
      height="180"
    />
    <div class="destination-card__body">
      <h3 class="destination-card__title" data-testid="card-title">{{ destination.name }}</h3>
      <p class="destination-card__meta">
        <span class="destination-card__region" data-testid="card-region">{{ destination.region }}</span>
        <span class="destination-card__capital" data-testid="card-capital">{{ destination.capital }}</span>
      </p>
      <p class="destination-card__population" data-testid="card-population">
        {{ t('population', { count: formattedPopulation }) }}
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { Destination } from '@/services/api';

const emit = defineEmits<{ select: [destination: Destination] }>();
const props = defineProps<{ destination: Destination }>();

const { t } = useI18n();

const formattedPopulation = computed((): string => {
  return new Intl.NumberFormat('uk-UA').format(props.destination.population);
});

const onClick = (): void => {
  emit('select', props.destination);
};
</script>

<style lang="scss" scoped>
.destination-card {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius;
  overflow: hidden;
  box-shadow: $shadow;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-hover;
  }

  &__image {
    width: 100%;
    height: 160px;
    object-fit: cover;
    background: $color-bg;
  }

  &__body {
    padding: 16px;
  }

  &__title {
    margin: 0 0 8px;
    font-size: 18px;
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    margin: 0 0 8px;
    color: $color-muted;
    font-size: 14px;
  }

  &__population {
    margin: 0;
    font-size: 14px;
    color: $color-text;
  }
}
</style>
