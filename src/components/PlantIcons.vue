<script setup lang="ts">
import PlantImage from "@/components/PlantImage.vue";
import type { FertilizerIcon } from "@/types/plant";

const props = defineProps<{
  fertilizersIcon?: FertilizerIcon[];
}>();
</script>

<template>
  <div
    v-if="props.fertilizersIcon?.length"
    class="icons"
    aria-label="Типи добрив"
  >
    <PlantImage
      v-for="icon in props.fertilizersIcon"
      :key="icon"
      :image="`assets/icons/${icon}.svg`"
      :alt="icon"
    />
  </div>
</template>

<style lang="scss" scoped>
.icons {
  display: flex;
  flex: 0 0 auto;
  gap: 0.35rem;
  align-items: center;

  & > img {
    width: 1.5rem;
    height: 1.5rem;
    padding: 0.15rem;
    border-radius: 50%;
    background: var(--color-mint-soft);
  }
}
</style>
