<template>
  <section class="detail-page" v-if="plant">
    <router-link to="/" class="back-link">
      <span aria-hidden="true">←</span> До колекції рослин
    </router-link>

    <div class="detail-card">
      <div class="detail-image">
        <PlantImage :image="plant.image" :alt="plant.title" />
      </div>
      <div class="detail-body">
        <h2>{{ plant.title }}</h2>
        <p v-if="plant.titlePopular" class="popular-title">
          {{ plant.titlePopular }}
        </p>
        <p v-if="plant.description" class="description">
          {{ plant.description }}
        </p>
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
        </dl>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import plants from "@/data/plants.json";
import PlantImage from "@/components/PlantImage.vue";

interface Plant {
  id: string;
  title: string;
  image: string;
  description: string;
  light: string;
  water: string;
  fertilizers?: string;
  lifeArea?: string;
  titlePopular?: string;
}

const route = useRoute();
const router = useRouter();

const plant = computed(() => {
  const id = route.params.id as string;
  return (plants as Plant[]).find((item) => item.id === id);
});

watch(
  plant,
  (currentPlant) => {
    if (!currentPlant) {
      router.replace("/");
    }
  },
  { immediate: true },
);
</script>

<style lang="scss" scoped>
.detail-page {
  max-width: 1100px;
  margin: 0 auto;
}

.detail-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
  min-height: min(70vh, 680px);
  border: 1px solid rgba(32, 48, 41, 0.055);
  border-radius: var(--radius-card);
  overflow: hidden;
  background: var(--color-paper);
  box-shadow: var(--shadow-card);
}

.detail-image {
  min-height: 28rem;
  background: var(--color-mint-soft);
}

.detail-body {
  align-self: center;
  padding: clamp(1rem, 4vw, 3.5rem);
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
  display: grid;
  gap: 0;
  margin-top: 2rem;
}

.care-item {
  display: flex;
  flex-direction: column;
  padding: 1rem 0;
  border-top: 1px solid var(--color-line);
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

@media (max-width: 760px) {
  .detail-card {
    grid-template-columns: 1fr;
  }

  .detail-image {
    min-height: 0;
  }
}
</style>
