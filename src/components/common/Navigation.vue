<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import ThemeToggle from "./ThemeToggle.vue";

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const activeSection = ref<string>("#hero");

const navItems = [
  { label: "Work", num: "01", href: "#projects" },
  { label: "About", num: "02", href: "#about" },
  { label: "Stack", num: "03", href: "#skills" },
  { label: "Contact", num: "04", href: "#contact" },
];

let sectionObserver: IntersectionObserver | null = null;

const handleScroll = () => {
  isScrolled.value = window.scrollY > 24;
  if (window.scrollY < 160) {
    activeSection.value = "#hero";
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape" && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false;
  }
};

const scrollToSection = (href: string) => {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
    isMobileMenuOpen.value = false;
  }
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("keydown", handleKeydown);
  handleScroll();

  const targets = ["#hero", "#projects", "#about", "#skills", "#contact"]
    .map((id) => document.querySelector(id))
    .filter((el): el is Element => Boolean(el));

  if (targets.length > 0 && "IntersectionObserver" in window) {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeSection.value = `#${entry.target.id}`;
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    targets.forEach((el) => sectionObserver?.observe(el));
  }
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("keydown", handleKeydown);
  sectionObserver?.disconnect();
});
</script>

<template>
  <header
    class="navigation"
    :class="{ scrolled: isScrolled, 'menu-open': isMobileMenuOpen }"
  >
    <div class="nav-container">
      <!-- Editorial Wordmark -->
      <a
        href="#hero"
        class="nav-logo"
        @click.prevent="scrollToSection('#hero')"
      >
        <span class="logo-name">Michael John Quieta</span>
        <span class="logo-divider" aria-hidden="true">/</span>
        <span class="logo-role">Software Engineer</span>
      </a>

      <!-- Desktop Navigation -->
      <nav aria-label="Primary navigation" class="nav-desktop">
        <ul class="nav-links">
          <li v-for="item in navItems" :key="item.href">
            <a
              :href="item.href"
              class="nav-link"
              :class="{ active: activeSection === item.href }"
              :aria-current="activeSection === item.href ? 'location' : undefined"
              @click.prevent="scrollToSection(item.href)"
            >
              <span class="nav-num" aria-hidden="true">{{ item.num }}</span>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>

      <!-- Actions -->
      <div class="nav-actions">
        <ThemeToggle />

        <button
          type="button"
          class="mobile-menu-btn"
          :class="{ active: isMobileMenuOpen }"
          @click="toggleMobileMenu"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
        >
          <span class="hamburger" aria-hidden="true">
            <span class="line" />
            <span class="line" />
          </span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <nav
      id="mobile-nav-drawer"
      aria-label="Mobile navigation"
      class="mobile-nav"
      :class="{ open: isMobileMenuOpen }"
      :aria-hidden="!isMobileMenuOpen"
    >
      <ul class="mobile-nav-links">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            class="mobile-nav-link"
            :class="{ active: activeSection === item.href }"
            :tabindex="isMobileMenuOpen ? 0 : -1"
            @click.prevent="scrollToSection(item.href)"
          >
            <span class="mobile-nav-num" aria-hidden="true">{{ item.num }}</span>
            <span>{{ item.label }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.navigation {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--header-height);
  display: flex;
  align-items: center;
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--transition-normal),
    border-color var(--transition-normal);
}

.navigation.scrolled,
.navigation.menu-open {
  background: var(--color-bg-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom-color: var(--color-border);
}

.nav-container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .nav-container {
    padding: 0 1.25rem;
  }
}

/* Wordmark */
.nav-logo {
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
  color: var(--color-text);
  white-space: nowrap;
}

.logo-name {
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.logo-divider {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-border-strong);
}

.logo-role {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

@media (max-width: 900px) {
  .logo-divider,
  .logo-role {
    display: none;
  }
}

/* Desktop Navigation */
.nav-desktop {
  display: flex;
  align-items: center;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
}

@media (max-width: 768px) {
  .nav-desktop {
    display: none;
  }
}

.nav-link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  padding: 0.5rem 0.875rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  border-radius: var(--radius-sm);
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
}

.nav-num {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-text);
  background: var(--color-bg-hover);
}

.nav-link.active {
  color: var(--color-text);
}

.nav-link.active .nav-num {
  color: var(--color-primary-text);
}

/* Actions */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mobile-menu-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast);
}

.mobile-menu-btn:hover {
  background: var(--color-bg-hover);
  border-color: var(--color-border-strong);
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: inline-flex;
  }
}

.hamburger {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 16px;
}

.line {
  display: block;
  width: 100%;
  height: 1.5px;
  background: currentColor;
  transition: transform var(--transition-normal);
}

.mobile-menu-btn.active .line:nth-child(1) {
  transform: translateY(3.25px) rotate(45deg);
}

.mobile-menu-btn.active .line:nth-child(2) {
  transform: translateY(-3.25px) rotate(-45deg);
}

/* Mobile Drawer */
.mobile-nav {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--color-bg-elevated);
  border-bottom: 1px solid var(--color-border);
  max-height: 0;
  overflow: hidden;
  visibility: hidden;
  transition:
    max-height 280ms var(--ease-out),
    visibility 280ms var(--ease-out);
}

.mobile-nav.open {
  max-height: 360px;
  visibility: visible;
}

.mobile-nav-links {
  list-style: none;
  padding: 0.75rem 1.25rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-nav-link {
  display: flex;
  align-items: baseline;
  gap: 0.875rem;
  padding: 0.875rem 0.75rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  border-radius: var(--radius-sm);
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast);
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background: var(--color-bg-hover);
  color: var(--color-text);
}

.mobile-nav-num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-primary-text);
}
</style>
