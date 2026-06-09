<template>
  <ul class="destination-list" data-testid="destination-list">
    <li
      v-for="destination in items"
      :key="destination.id"
      class="destination-list__item"
    >
      <DestinationCard :destination="destination" @select="onSelect" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import DestinationCard from '@/components/DestinationCard.vue';
import type { Destination } from '@/services/api';

const emit = defineEmits<{ select: [destination: Destination] }>();
defineProps<{ items: Destination[] }>();

const onSelect = (destination: Destination): void => {
  emit('select', destination);
};
</script>

<style lang="scss" scoped>
.destination-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;

  @include respond('sm') {
    grid-template-columns: repeat(2, 1fr);
  }

  @include respond('md') {
    grid-template-columns: repeat(3, 1fr);
  }

  @include respond('lg') {
    grid-template-columns: repeat(4, 1fr);
  }

  &__item {
    min-width: 0;
  }
}
</style>
