<template>
  <aside
    id="mobile-plant-menu"
    ref="drawerPanel"
    class="app-aside"
    :class="{ 'is-menu-open': isMenuOpen }"
    :inert="isMobileViewport && !isMenuOpen"
    :aria-hidden="isMobileViewport && !isMenuOpen"
    :role="isMenuOpen && isMobileViewport ? 'dialog' : undefined"
    :aria-modal="isMenuOpen && isMobileViewport ? 'true' : undefined"
    :aria-labelledby="
      isMenuOpen && isMobileViewport ? 'mobile-menu-title' : undefined
    "
    :tabindex="isMenuOpen && isMobileViewport ? -1 : undefined"
    @keydown.esc.prevent="closeMenu"
  >
    <div class="section-actions">
      <button
        type="button"
        class="close-menu"
        aria-label="Закрити меню"
        @click="closeMenu"
      >
        Закрити X
      </button>
    </div>
    <router-link
      to="/"
      class="brand"
      aria-label="GreenNotes — до колекції рослин"
      @click="closeMenu"
    >
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M19.5 4.5C11.3 4.8 6.1 7.7 5.2 13.1c-.5 3.1 1.2 5.4 4 5.4 6.2 0 9.7-6.1 10.3-14Z"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          />
          <path
            d="M3.5 21c2.4-5.3 6-8.5 11-10.7"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          />
        </svg>
      </span>
      <span class="brand-name">Green<span>Notes</span></span>
    </router-link>

    <nav class="aside-list" aria-label="Рослини">
      <router-link
        v-for="p in plantsList"
        :key="p.id"
        class="aside-item"
        :to="{ name: 'PlantDetail', params: { id: p.id } }"
        @click="closeMenu"
      >
        <div>{{ p.title }}</div>
        <small v-if="p.titlePopular">{{ p.titlePopular }}</small>
      </router-link>
    </nav>
  </aside>

  <div
    v-if="isMenuOpen && isMobileViewport"
    class="mobile-menu-backdrop"
    aria-hidden="true"
    @click="closeMenu"
  ></div>

  <nav class="mobile-bottom-nav" aria-label="Мобільна навігація">
    <router-link to="/" class="bottom-nav-item">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M19.5 4.5C11.3 4.8 6.1 7.7 5.2 13.1c-.5 3.1 1.2 5.4 4 5.4 6.2 0 9.7-6.1 10.3-14Z"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <path
          d="M3.5 21c2.4-5.3 6-8.5 11-10.7"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
        />
      </svg>
      <span>Колекція</span>
    </router-link>

    <button
      ref="menuButton"
      type="button"
      class="bottom-nav-item"
      aria-controls="mobile-plant-menu"
      :aria-expanded="isMenuOpen"
      @click="toggleMenu"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        />
      </svg>
      <span>Рослини</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import plants from "../data/plants.json";

interface Plant {
  id: string;
  image: string;
  title: string;
  titlePopular?: string;
}

const plantsList: Plant[] = plants as Plant[];
const isMenuOpen = ref(false);
const isMobileViewport = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const drawerPanel = ref<HTMLElement | null>(null);
let previousBodyOverflow = "";
let mobileMediaQuery: MediaQueryList | undefined;

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const handleViewportChange = (event: MediaQueryListEvent) => {
  isMobileViewport.value = event.matches;
  if (!event.matches) {
    closeMenu();
  }
};

onMounted(() => {
  mobileMediaQuery = window.matchMedia("(max-width: 800px)");
  isMobileViewport.value = mobileMediaQuery.matches;
  mobileMediaQuery.addEventListener("change", handleViewportChange);
});

watch(isMenuOpen, async (isOpen) => {
  if (isOpen) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    await nextTick();
    drawerPanel.value?.focus();
    return;
  }

  document.body.style.overflow = previousBodyOverflow;
  await nextTick();
  menuButton.value?.focus();
});

onBeforeUnmount(() => {
  document.body.style.overflow = previousBodyOverflow;
  mobileMediaQuery?.removeEventListener("change", handleViewportChange);
});
</script>

<style lang="scss" scoped>
.app-aside {
  position: sticky;
  top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  max-height: calc(100vh - 4rem);
  padding: 0.5rem 0;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  width: fit-content;
  color: var(--color-ink);
}

.brand-mark {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border-radius: 0.9rem;
  background: var(--color-forest);
  color: white;

  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
}

.brand-name {
  font-size: 1.2rem;
  font-weight: 750;
  letter-spacing: -0.05em;

  span {
    color: var(--color-forest);
  }
}

.section-actions {
  display: none;
}

.plant-count {
  display: grid;
  min-width: 1.6rem;
  height: 1.6rem;
  place-items: center;
  border-radius: 50%;
  background: var(--color-mint-soft);
  color: var(--color-forest);
  font-size: 0.7rem;
  letter-spacing: 0;
}

.aside-list {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  overflow: auto;
  padding-right: 0.25rem;
}

.aside-item {
  padding: 0.55rem 0.75rem;
  border-radius: 0.75rem;
  color: var(--color-muted);
  font-size: 0.88rem;
  line-height: 1;
  transition:
    color 160ms ease,
    background 160ms ease;

  &.router-link-active {
    background: var(--color-forest);
    color: white;
  }

  small {
    font-size: 0.69rem;
    opacity: 0.72;
  }
}

.note-icon {
  color: var(--color-forest);
}

.mobile-bottom-nav,
.mobile-menu-backdrop {
  display: none;
}

@media (max-width: 800px) {
  .app-aside {
    position: fixed;
    z-index: 31;
    inset: 0 auto 0 0;
    gap: 0.5rem;
    width: min(86vw, 360px);
    height: 100vh;
    height: 100dvh;
    max-height: none;
    overflow: hidden;
    padding: 1.5rem 1rem calc(1.25rem + env(safe-area-inset-bottom));
    background: var(--color-ivory);
    box-shadow: 16px 0 48px rgba(20, 33, 28, 0.13);
    transform: translateX(-105%);
    visibility: hidden;
    pointer-events: none;
    transition:
      transform 220ms ease,
      visibility 0s linear 220ms;
  }

  .app-aside.is-menu-open {
    transform: translateX(0);
    visibility: visible;
    pointer-events: auto;
    transition: transform 220ms ease;
  }

  .section-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.6rem;
  }

  .close-menu {
    all: unset;
    color: var(--color-ink);
    font-size: 1rem;
    line-height: 1;
  }

  .aside-list {
    display: flex;
    flex: 1;
    min-height: 0;
    flex-direction: column;
    gap: 0.25rem;
    overflow: auto;
    padding: 0.25rem 0.1rem;
  }

  .mobile-menu-backdrop {
    position: fixed;
    z-index: 30;
    inset: 0;
    display: block;
    background: rgba(20, 33, 28, 0.38);
    backdrop-filter: blur(3px);
  }

  .mobile-bottom-nav {
    position: fixed;
    z-index: 20;
    right: 0;
    bottom: 0;
    left: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom));
    border-top: 1px solid var(--color-line);
    background: rgba(255, 254, 250, 0.94);
    backdrop-filter: blur(16px);
  }

  .bottom-nav-item {
    display: flex;
    min-height: 3.2rem;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 0.2rem;
    color: var(--color-muted);
    font-size: 0.7rem;
    font-weight: 650;

    svg {
      width: 1.25rem;
      height: 1.25rem;
    }

    &.router-link-active,
    &[aria-expanded="true"] {
      color: var(--color-forest);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-aside {
    transition-duration: 0.01ms !important;
  }
}
</style>
