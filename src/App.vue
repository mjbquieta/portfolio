<script setup lang="ts">
import { useTheme } from "./composables/useTheme";

import SpaceBackground from "./components/common/SpaceBackground.vue";
import Navigation from "./components/common/Navigation.vue";
import HeroSection from "./components/sections/HeroSection.vue";
import ProjectsSection from "./components/sections/ProjectsSection.vue";
import AboutSection from "./components/sections/AboutSection.vue";
import SkillsSection from "./components/sections/SkillsSection.vue";
import ContactSection from "./components/sections/ContactSection.vue";

// Initialize persisted / system theme
useTheme();
</script>

<template>
  <div class="app-wrapper">
    <a href="#main-content" class="skip-link">Skip to content</a>

    <!-- Subtle architectural grid backdrop -->
    <SpaceBackground />

    <!-- Fixed editorial navigation -->
    <Navigation />

    <!-- Main content ordered for engineering credibility -->
    <main id="main-content" class="main-content">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <ContactSection />
    </main>
  </div>
</template>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  position: relative;
}

.main-content {
  position: relative;
  z-index: 1;
}
</style>
