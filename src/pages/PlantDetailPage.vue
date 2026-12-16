<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import plants from "@/data/plants.json";
import PlantImage from "@/components/PlantImage.vue";
import PlantIcons from "@/components/PlantIcons.vue";
import type { Plant } from "@/types/plant";

const route = useRoute();

const plant = computed(() => {
  const id = route.params.id as string;
  return (plants as Plant[]).find((item) => item.id === id);
});
</script>

<template>
  <section class="detail-page" v-if="plant">
    <router-link to="/" class="back-link">
      <span aria-hidden="true">←</span> До колекції рослин
    </router-link>

    <div class="detail-card columns">
      <div class="detail-image">
        <PlantImage :image="plant.image" :alt="plant.title" />
      </div>
      <div class="detail-body">
        <h2>{{ plant.title }}</h2>
        <p v-if="plant.titlePopular" class="popular-title">
          {{ plant.titlePopular }}
        </p>
        <PlantIcons :fertilizersIcon="plant.fertilizersIcon" />
      </div>
    </div>

    <div class="detail-card detail-body">
      <dl class="care-list">
        <div v-if="plant.light" class="care-item">
          <dt>Освітлення</dt>
          <dd>{{ plant.light }}</dd>
        </div>
        <div v-if="plant.water" class="care-item">
          <dt>Полив</dt>
          <dd>{{ plant.water }}</dd>
        </div>
        <div v-if="plant.fertilizers" class="care-item">
          <dt>Підживлення</dt>
          <dd>{{ plant.fertilizers }}</dd>
        </div>
        <div v-if="plant.lifeArea" class="care-item">
          <dt>Природне середовище</dt>
          <dd>{{ plant.lifeArea }}</dd>
        </div>
        <p v-if="plant.description" class="description">
          {{ plant.description }}
        </p>
      </dl>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.detail-page {
  max-width: 1100px;
  margin: 0 auto;
}
.columns {
  display: grid;
  grid-template-columns: minmax(160px, 400px) minmax(300px, 1fr);
  min-height: min(70vh, 680px);
}

.detail-card {
  border: 1px solid rgba(32, 48, 41, 0.055);
  border-radius: var(--radius-card);
  overflow: hidden;
  background: var(--color-paper);
  box-shadow: var(--shadow-card);
  margin-bottom: 1rem;
}

.detail-image {
  background: var(--color-mint-soft);
}

.detail-body {
  padding: 1rem;
}

h2 {
  margin-top: 0.8rem;
  color: var(--color-ink);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.2rem, 4vw, 3.5rem);
  font-weight: 400;
  letter-spacing: -0.06em;
  line-height: 1.05;
}

.popular-title {
  margin-top: 0.5rem;
  color: var(--color-muted);
  font-size: 1rem;
}

.description {
  margin-top: 1.25rem;
  color: var(--color-muted);
  line-height: 1.75;
}

.care-list {
  margin: 0;
}

.care-item {
  display: flex;
  flex-direction: column;
  padding: 1rem 0;
}

dt {
  margin-bottom: 0.2rem;
  color: var(--color-ink);
  font-size: 0.85rem;
  font-weight: 700;
}

dd {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.85rem;
  line-height: 1.55;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1.25rem;
  color: var(--color-forest);
  font-size: 0.86rem;
  font-weight: 700;
  transition: color 160ms ease;

  &:hover {
    color: var(--color-forest-deep);
  }
}

.icons {
  margin-top: 1.75rem;
  & > :deep() img {
    width: 2.5rem;
    height: 2.5rem;
    padding: 0.35rem;
  }
}

@media (max-width: 760px) {
  .detail-card {
    grid-template-columns: 1fr;
  }

  .detail-image {
    min-height: 0;
  }
}
</style>
