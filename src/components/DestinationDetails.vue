<template>
  <div class="destination-details" role="dialog" aria-modal="true" @click.self="onClose">
    <div class="destination-details__panel">
      <button
        class="destination-details__close"
        type="button"
        :aria-label="t('close')"
        data-testid="details-close"
        @click="onClose"
      >
        ×
      </button>
      <img
        class="destination-details__image"
        :src="destination.flag"
        :alt="destination.flagAlt"
      />
      <h2 class="destination-details__title">{{ destination.name }}</h2>
      <dl class="destination-details__facts">
        <div class="destination-details__fact">
          <dt>{{ t('regionLabel') }}</dt>
          <dd>{{ destination.region }}</dd>
        </div>
        <div class="destination-details__fact">
          <dt>{{ t('capitalLabel') }}</dt>
          <dd>{{ destination.capital }}</dd>
        </div>
        <div class="destination-details__fact">
          <dt>{{ t('populationLabel') }}</dt>
          <dd>{{ formattedPopulation }}</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { Destination } from '@/services/api';

const emit = defineEmits<{ close: [] }>();
const props = defineProps<{ destination: Destination }>();

const { t } = useI18n();

const formattedPopulation = computed((): string => {
  return new Intl.NumberFormat('uk-UA').format(props.destination.population);
});

const onClose = (): void => {
  emit('close');
};
</script>

<style lang="scss" scoped>
.destination-details {
  position: fixed;
  inset: 0;
  background: rgba(53, 73, 94, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 100;

  &__panel {
    position: relative;
    width: 100%;
    max-width: 440px;
    background: $color-surface;
    border-radius: $radius;
    padding: 24px;
    box-shadow: $shadow-hover;
  }

  &__close {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 32px;
    height: 32px;
    font-size: 22px;
    line-height: 1;
    border: none;
    border-radius: 50%;
    background: $color-bg;
    color: $color-text;
    cursor: pointer;
  }

  &__image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: $radius;
    margin-bottom: 16px;
  }

  &__title {
    margin: 0 0 16px;
  }

  &__facts {
    margin: 0;
  }

  &__fact {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid $color-border;

    &:last-child {
      border-bottom: none;
    }

    dt {
      color: $color-muted;
    }

    dd {
      margin: 0;
      font-weight: 600;
    }
  }
}
</style>
