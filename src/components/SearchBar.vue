<template>
  <form class="search-bar" role="search" @submit.prevent="onSubmit">
    <input
      v-model="term"
      class="search-bar__input"
      type="search"
      name="query"
      :placeholder="t('searchPlaceholder')"
      :aria-label="t('searchButton')"
      data-testid="search-input"
    />
    <button class="search-bar__button" type="submit" data-testid="search-submit">
      {{ t('searchButton') }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { watchDebounced } from '@vueuse/core';
import { useI18n } from 'vue-i18n';

const emit = defineEmits<{ search: [term: string] }>();

const { t } = useI18n();
const term = ref<string>('');

const onSubmit = (): void => {
  emit('search', term.value);
};

// Search as the user types, but wait for a pause to avoid a request per keystroke.
watchDebounced(
  term,
  (value: string): void => {
    emit('search', value);
  },
  { debounce: 350 },
);
</script>

<style lang="scss" scoped>
.search-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;

  @include respond('sm') {
    flex-direction: row;
  }

  &__input {
    flex: 1;
    padding: 12px 16px;
    font-size: 16px;
    border: 1px solid $color-border;
    border-radius: $radius;
    background: $color-surface;
    color: $color-text;

    &:focus {
      outline: none;
      border-color: $color-primary;
    }
  }

  &__button {
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    background: $color-primary;
    border: none;
    border-radius: $radius;
    cursor: pointer;
    transition: background 0.15s ease;

    &:hover {
      background: $color-primary-hover;
    }
  }
}
</style>
