<script setup lang="ts">
// CSS-only architectural surface: zero canvas CPU burn, crisp in light & dark modes
</script>

<template>
  <div class="surface-backdrop" aria-hidden="true">
    <div class="architectural-grid"></div>
  </div>
</template>

<style scoped>
.surface-backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-color: var(--color-bg);
  overflow: hidden;
}

.architectural-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--color-border) 1px, transparent 1px),
    linear-gradient(to bottom, var(--color-border) 1px, transparent 1px);
  background-size: 72px 72px;
  opacity: 0.28;
  mask-image: radial-gradient(
    ellipse 85% 65% at 50% 0%,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.25) 55%,
    transparent 100%
  );
  -webkit-mask-image: radial-gradient(
    ellipse 85% 65% at 50% 0%,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.25) 55%,
    transparent 100%
  );
}

:root[data-theme="light"] .architectural-grid {
  opacity: 0.45;
}
</style>
