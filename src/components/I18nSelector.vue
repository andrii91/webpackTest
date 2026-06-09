<template>
  <label class="i18n-selector">
    <span class="i18n-selector__label">{{ t('language') }}</span>
    <select
      v-model="locale"
      class="i18n-selector__select"
      name="locale"
      data-testid="locale-select"
    >
      <option
        v-for="option in localeOptions"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </label>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

interface LocaleOption {
  value: string;
  label: string;
}

const { t, locale } = useI18n({ useScope: 'global' });

const localeOptions: LocaleOption[] = [
  { value: 'uk', label: 'Українська' },
  { value: 'en', label: 'English' },
];
</script>

<style lang="scss" scoped>
.i18n-selector {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-size: 14px;

  &__select {
    padding: 6px 10px;
    font-size: 14px;
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: $radius;
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    cursor: pointer;

    option {
      color: $color-text;
    }
  }
}
</style>
