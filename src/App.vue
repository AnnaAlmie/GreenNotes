<template>
  <main class="app-shell">
    <AsideMenu />

    <div class="content-wrap">
      <section class="app-content">
        <router-view />
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import AsideMenu from "./components/AsideMenu.vue";
</script>

<style lang="scss" scoped>
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  gap: clamp(1.5rem, 3vw, 3.5rem);
  max-width: 1600px;
  margin: 0 auto;
  padding: clamp(1rem, 3vw, 3rem);
}

.app-content {
  width: 100%;
  min-width: 0;
  padding: clamp(0.25rem, 1.5vw, 1.5rem) 0;
}

@media (max-width: 800px) {
  .app-shell {
    display: block;
    padding: 1rem 1rem calc(5.5rem + env(safe-area-inset-bottom));
  }

  .app-content {
    padding-top: 0;
  }
}
</style>
