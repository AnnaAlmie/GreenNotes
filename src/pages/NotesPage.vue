<template>
  <section class="page-page">
    <header class="page-header">
      <div class="collection-heading">
        <div>
          <h2>Ваша колекція</h2>
          <p>{{ filteredPlants.length }} рослин для вашого простору</p>
        </div>
      </div>

      <label class="search-field">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle
            cx="10.8"
            cy="10.8"
            r="6.8"
            stroke="currentColor"
            stroke-width="1.7"
          />
          <path
            d="m16 16 4.5 4.5"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          />
        </svg>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Знайти рослину"
        />
      </label>
    </header>

    <div v-if="filteredPlants.length" class="cards-grid">
      <router-link
        v-for="plant in filteredPlants"
        :key="plant.id"
        :to="{ name: 'PlantDetail', params: { id: plant.id } }"
        class="card-link"
      >
        <PlantCard :plant="plant" />
      </router-link>
    </div>

    <div v-else class="empty-state">
      <span aria-hidden="true">⌕</span>
      <h2>Не знайшли такої рослини</h2>
      <p>Спробуйте іншу назву або перевірте написання.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import PlantCard from "../components/PlantCard.vue";
import plantData from "../data/plants.json";

interface Plant {
  id: string;
  title: string;
  titlePopular?: string;
  image: string;
  fertilizersIcon: Array<
    "mineral" | "organic" | "flower" | "leaf" | "cactus" | "citrus"
  >;
  description: string;
  light: string;
  water: string;
}

const plants: Plant[] = plantData as Plant[];
const searchQuery = ref("");
const filteredPlants = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase("uk");

  if (!query) {
    return plants;
  }

  return plants.filter((plant) =>
    `${plant.title} ${plant.titlePopular ?? ""}`
      .toLocaleLowerCase("uk")
      .includes(query),
  );
});
</script>

<style lang="scss" scoped>
.page-page {
  width: 100%;
}

.page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: clamp(2.5rem, 6vw, 5rem);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1rem;
  color: var(--color-forest);
  font-size: 0.69rem;
  font-weight: 750;
  letter-spacing: 0.17em;
}

.eyebrow-dot {
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50%;
  background: var(--color-forest);
  box-shadow: 0 0 0 4px var(--color-mint-soft);
}

h1 {
  max-width: 12ch;
  color: var(--color-ink);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.6rem, 5vw, 4.7rem);
  font-weight: 400;
  letter-spacing: -0.065em;
  line-height: 1.04;
}

h1 em {
  color: var(--color-forest);
  font-weight: 400;
}

.search-field {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  width: min(100%, 19rem);
  min-height: 2.35rem;
  padding: 0 1rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-paper);
  color: var(--color-muted);
  box-shadow: 0 5px 20px rgba(32, 48, 41, 0.035);
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;

  &:focus-within {
    border-color: var(--color-mint);
    box-shadow: 0 0 0 4px rgba(169, 215, 200, 0.25);
  }

  svg {
    flex: 0 0 auto;
    width: 1.2rem;
    height: 1.2rem;
  }

  input {
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--color-ink);
    font-size: 0.88rem;

    &::placeholder {
      color: #929a95;
    }
  }

  input::-webkit-search-cancel-button {
    cursor: pointer;
  }
}

.collection-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;

  h2 {
    color: var(--color-ink);
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.65rem;
    font-weight: 400;
    letter-spacing: -0.04em;
  }

  p {
    margin-top: 0.25rem;
    color: var(--color-muted);
    font-size: 0.83rem;
  }
}

.collection-index {
  color: var(--color-muted);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.13em;

  span {
    margin: 0 0.3rem;
    color: var(--color-mint);
  }
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 160px), 2fr));
  gap: 0.5rem;
}

.card-link {
  display: block;
  min-width: 0;
  color: inherit;
}

.empty-state {
  display: grid;
  min-height: 18rem;
  place-content: center;
  justify-items: center;
  padding: 2rem;
  border: 1px dashed #cbd9d1;
  border-radius: var(--radius-card);
  text-align: center;

  > span {
    display: grid;
    width: 3rem;
    height: 3rem;
    margin-bottom: 1rem;
    place-items: center;
    border-radius: 50%;
    background: var(--color-mint-soft);
    color: var(--color-forest);
    font-size: 1.5rem;
  }

  h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.4rem;
    font-weight: 400;
  }

  p {
    margin-top: 0.4rem;
    color: var(--color-muted);
    font-size: 0.88rem;
  }
}

@media (max-width: 700px) {
  .page-header {
    align-items: stretch;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2.5rem;
  }

  .search-field {
    width: 100%;
  }

  .collection-index {
    display: none;
  }
}
</style>
