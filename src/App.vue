<template>
  <div class="app">
    <header class="app__header">
      <div class="container">
        <div class="app__topbar">
          <h1 class="app__title">{{ t('appTitle') }}</h1>
          <I18nSelector />
        </div>
        <p class="app__subtitle">{{ t('appSubtitle') }}</p>
        <SearchBar @search="onSearch" />
      </div>
    </header>

    <main class="container app__main">
      <p v-if="isLoading" class="app__status" data-testid="status-loading">{{ t('loading') }}</p>
      <p v-else-if="error" class="app__status app__status--error" data-testid="status-error">
        {{ error }}
      </p>
      <p v-else-if="isEmpty" class="app__status" data-testid="status-empty">{{ t('empty') }}</p>
      <DestinationList v-else :items="destinations" @select="onSelect" />
    </main>

    <!-- Lazily loaded: ships in a separate chunk, fetched only when opened. -->
    <component
      :is="DestinationDetails"
      v-if="selected"
      :destination="selected"
      @close="onClose"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, defineAsyncComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import SearchBar from '@/components/SearchBar.vue';
import I18nSelector from '@/components/I18nSelector.vue';
import DestinationList from '@/components/DestinationList.vue';
import { useDestinations } from '@/composables/destinations';
import type { Destination } from '@/services/api';

// Code splitting: the modal lives in its own bundle chunk.
const DestinationDetails = defineAsyncComponent(() => import('@/components/DestinationDetails.vue'));

const { t } = useI18n();
const { destinations, isLoading, error, isEmpty, load } = useDestinations();

const selected = ref<Destination | null>(null);

onMounted(() => {
  load();
});

const onSearch = (term: string): void => {
  load(term);
};

const onSelect = (destination: Destination): void => {
  selected.value = destination;
};

const onClose = (): void => {
  selected.value = null;
};
</script>

<style lang="scss" scoped>
.app {
  min-height: 100vh;

  &__header {
    background: linear-gradient(135deg, $color-primary, $color-primary-dark);
    color: #fff;
    padding: 32px 0;

    @include respond('md') {
      padding: 48px 0;
    }
  }

  &__topbar {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
  }

  &__title {
    margin: 0 0 4px;
    font-size: 28px;

    @include respond('md') {
      font-size: 36px;
    }
  }

  &__subtitle {
    margin: 0 0 20px;
    opacity: 0.9;
  }

  &__main {
    padding-top: 32px;
    padding-bottom: 48px;
  }

  &__status {
    text-align: center;
    color: $color-muted;
    padding: 48px 0;

    &--error {
      color: #d9534f;
    }
  }
}
</style>
