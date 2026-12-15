<script setup lang="ts">
import PlantImage from "@/components/PlantImage.vue";

interface Plant {
  id: string;
  title: string;
  titlePopular?: string;
  image: string;
  fertilizersIcon?: Array<
    "mineral" | "organic" | "flower" | "leaf" | "cactus" | "citrus"
  >;
}

const props = defineProps<{ plant: Plant }>();
</script>

<template>
  <article class="plant-card">
    <div class="image-wrap">
      <PlantImage :image="plant.image" :alt="plant.title" />
    </div>
    <div class="card-body">
      <div class="card-heading">
        <div>
          <h3>{{ plant.title }}</h3>
          <span v-if="plant.titlePopular" class="popular-name">{{
            plant.titlePopular
          }}</span>
        </div>
      </div>
      <div
        v-if="plant.fertilizersIcon?.length"
        class="icons"
        aria-label="Типи добрив"
      >
        <PlantImage
          v-for="icon in plant.fertilizersIcon"
          :key="icon"
          :image="`assets/icons/${icon}.svg`"
          :alt="icon"
        />
      </div>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.plant-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  border: 1px solid rgba(32, 48, 41, 0.055);
  border-radius: var(--radius-card);
  overflow: hidden;
  background: var(--color-paper);
  box-shadow: 0 4px 16px rgba(32, 48, 41, 0.035);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;
}

.image-wrap {
  position: relative;
  width: 100%;
  overflow: hidden;
  aspect-ratio: 1 / 1.6;
  background: var(--color-mint-soft);

  :deep(img) {
    transition: transform 450ms cubic-bezier(0.2, 0.65, 0.3, 1);
  }
}

.plant-card:hover {
  transform: translateY(-4px);
  border-color: rgba(23, 107, 87, 0.2);
  box-shadow: var(--shadow-card);

  .image-wrap :deep(img) {
    transform: scale(1.04);
  }
}

.card-body {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: auto;
  gap: 0.75rem;
  padding: 0.5rem;
}

.card-heading {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

h3 {
  overflow: hidden;
  color: var(--color-ink);
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.12rem;
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.025em;
}

.popular-name {
  display: block;
  margin-bottom: 0.2rem;
  color: var(--color-muted);
  font-size: 0.68rem;
}

.icons {
  display: flex;
  flex: 0 0 auto;
  gap: 0.35rem;
  align-items: center;

  & > img {
    width: 1.5rem;
    height: 1.5rem;
    padding: 0.2rem;
    border-radius: 50%;
    background: var(--color-mint-soft);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
  }
}
</style>
