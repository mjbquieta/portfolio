<script setup lang="ts">
import { ref, computed } from "vue";
import { useScrollReveal } from "../../composables/useScrollReveal";

interface StackItem {
  name: string;
  icon: string;
  tier: "Core" | "Production" | "Working";
  category: string;
  categoryLabel: string;
}

const { isVisible, setTarget } = useScrollReveal();

const activeCategory = ref<string>("all");

const categories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "mobile", label: "Mobile" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud" },
  { id: "devops", label: "DevOps" },
  { id: "database", label: "Database" },
  { id: "ai", label: "AI / ML" },
];

const skills: StackItem[] = [
  {
    name: "TypeScript / JS",
    icon: "devicon-typescript-plain",
    tier: "Core",
    category: "frontend",
    categoryLabel: "Frontend",
  },
  {
    name: "Vue.js / Nuxt",
    icon: "devicon-vuejs-plain",
    tier: "Core",
    category: "frontend",
    categoryLabel: "Frontend",
  },
  {
    name: "React / Next.js",
    icon: "devicon-react-original",
    tier: "Production",
    category: "frontend",
    categoryLabel: "Frontend",
  },
  {
    name: "Tailwind CSS",
    icon: "devicon-tailwindcss-original",
    tier: "Core",
    category: "frontend",
    categoryLabel: "Frontend",
  },
  {
    name: "React Native",
    icon: "devicon-react-original",
    tier: "Production",
    category: "mobile",
    categoryLabel: "Mobile",
  },
  {
    name: "NativeWind",
    icon: "devicon-tailwindcss-original",
    tier: "Production",
    category: "mobile",
    categoryLabel: "Mobile",
  },
  {
    name: "NestJS",
    icon: "devicon-nestjs-original",
    tier: "Core",
    category: "backend",
    categoryLabel: "Backend",
  },
  {
    name: "Node.js",
    icon: "devicon-nodejs-plain",
    tier: "Core",
    category: "backend",
    categoryLabel: "Backend",
  },
  {
    name: "Java / Scala",
    icon: "devicon-java-plain",
    tier: "Production",
    category: "backend",
    categoryLabel: "Backend",
  },
  {
    name: "AWS",
    icon: "devicon-amazonwebservices-plain-wordmark",
    tier: "Core",
    category: "cloud",
    categoryLabel: "Cloud",
  },
  {
    name: "Google Cloud",
    icon: "devicon-googlecloud-plain",
    tier: "Production",
    category: "cloud",
    categoryLabel: "Cloud",
  },
  {
    name: "Docker",
    icon: "devicon-docker-plain",
    tier: "Core",
    category: "devops",
    categoryLabel: "DevOps",
  },
  {
    name: "Kubernetes",
    icon: "devicon-kubernetes-plain",
    tier: "Working",
    category: "devops",
    categoryLabel: "DevOps",
  },
  {
    name: "CI/CD Pipelines",
    icon: "devicon-githubactions-plain",
    tier: "Core",
    category: "devops",
    categoryLabel: "DevOps",
  },
  {
    name: "Linux",
    icon: "devicon-linux-plain",
    tier: "Core",
    category: "devops",
    categoryLabel: "DevOps",
  },
  {
    name: "PostgreSQL",
    icon: "devicon-postgresql-plain",
    tier: "Core",
    category: "database",
    categoryLabel: "Database",
  },
  {
    name: "MongoDB",
    icon: "devicon-mongodb-plain",
    tier: "Production",
    category: "database",
    categoryLabel: "Database",
  },
  {
    name: "Supabase",
    icon: "devicon-supabase-plain",
    tier: "Production",
    category: "database",
    categoryLabel: "Database",
  },
  {
    name: "LLM Integration",
    icon: "devicon-tensorflow-original",
    tier: "Production",
    category: "ai",
    categoryLabel: "AI / ML",
  },
  {
    name: "Pinecone DB",
    icon: "devicon-pytorch-original",
    tier: "Production",
    category: "ai",
    categoryLabel: "AI / ML",
  },
  {
    name: "Prompt Engineering",
    icon: "devicon-jupyter-plain",
    tier: "Production",
    category: "ai",
    categoryLabel: "AI / ML",
  },
];

const practiceAreas = [
  {
    title: "Web & Mobile",
    summary: "Vue, Nuxt, React, Next.js, and React Native apps with accessible UI architecture.",
  },
  {
    title: "APIs & Data",
    summary: "NestJS, Node.js, Java/Scala services backed by PostgreSQL, MongoDB, and Supabase.",
  },
  {
    title: "Cloud & DevSecOps",
    summary: "AWS & GCP deployments, Docker, Kubernetes, Linux administration, and automated CI/CD.",
  },
  {
    title: "Applied AI / RAG",
    summary: "HIPAA-aware LLM orchestration, Pinecone vector search, and structured prompt pipelines.",
  },
];

const getCategoryCount = (id: string) => {
  if (id === "all") return skills.length;
  return skills.filter((s) => s.category === id).length;
};

const filteredSkills = computed(() => {
  if (activeCategory.value === "all") return skills;
  return skills.filter((skill) => skill.category === activeCategory.value);
});
</script>

<template>
  <section
    id="skills"
    class="skills-section"
    :ref="(el) => setTarget(el as HTMLElement)"
  >
    <div class="container skills-container" :class="{ visible: isVisible }">
      <!-- Section Header -->
      <header class="editorial-header">
        <div class="editorial-index">
          <span class="editorial-index-num">03</span>
          <span>Technical Stack</span>
        </div>
        <div>
          <h2 class="editorial-heading">
            Tools &amp; platforms used in <em>production</em>
          </h2>
          <p class="editorial-lead">
            Chosen for longevity, type safety, and operational clarity across
            frontend, mobile, backend, cloud, and applied AI workflows.
          </p>
        </div>
      </header>

      <!-- Practice Areas Summary -->
      <div class="practice-grid">
        <div
          v-for="area in practiceAreas"
          :key="area.title"
          class="practice-cell"
        >
          <h3 class="practice-title">{{ area.title }}</h3>
          <p class="practice-summary">{{ area.summary }}</p>
        </div>
      </div>

      <!-- Category Filter Tabs -->
      <div class="filter-bar" role="group" aria-label="Filter technologies by category">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          class="filter-btn"
          :class="{ active: activeCategory === cat.id }"
          :aria-pressed="activeCategory === cat.id"
          @click="activeCategory = cat.id"
        >
          <span>{{ cat.label }}</span>
          <span class="filter-count">{{ getCategoryCount(cat.id) }}</span>
        </button>
      </div>

      <!-- Architectural Hairline Matrix -->
      <div class="stack-matrix">
        <div
          v-for="skill in filteredSkills"
          :key="skill.name"
          class="stack-cell"
        >
          <div class="stack-cell-top">
            <span class="stack-icon" aria-hidden="true">
              <i :class="skill.icon"></i>
            </span>
            <span
              class="tier-badge"
              :class="`tier-badge--${skill.tier.toLowerCase()}`"
            >
              {{ skill.tier }}
            </span>
          </div>

          <div class="stack-cell-body">
            <span class="stack-name">{{ skill.name }}</span>
            <span class="stack-cat">{{ skill.categoryLabel }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  padding: var(--section-py) 0;
  border-bottom: 1px solid var(--color-border);
}

.skills-container {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow);
}

.skills-container.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Practice Areas */
.practice-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
  padding-bottom: 2.5rem;
  margin-bottom: 2.5rem;
  border-bottom: 1px solid var(--color-border);
}

@media (max-width: 960px) {
  .practice-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .practice-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
}

.practice-title {
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 0.375rem;
}

.practice-summary {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-text-secondary);
}

/* Filter Bar */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.75rem;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 36px;
  padding: 0.4rem 0.85rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.filter-btn:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
  background: var(--color-bg-hover);
}

.filter-btn.active {
  color: var(--color-cta-text);
  background: var(--color-cta-bg);
  border-color: var(--color-cta-bg);
}

.filter-count {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  opacity: 0.72;
}

/* Hairline Stack Matrix: 3 cols on desktop divides 21 items cleanly with zero orphan gaps */
.stack-matrix {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--color-border);
  border-left: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg-elevated);
}

@media (max-width: 860px) {
  .stack-matrix {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 460px) {
  .stack-matrix {
    grid-template-columns: 1fr;
  }
}

.stack-cell {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.125rem;
  padding: 1.125rem 1.25rem;
  background: var(--color-bg-elevated);
  border-right: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  transition: background-color var(--transition-fast);
}

.stack-cell:hover {
  background: var(--color-bg-subtle);
}

.stack-cell-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.stack-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.stack-icon i {
  font-size: 22px;
  line-height: 1;
}

.stack-cell:hover .stack-icon {
  color: var(--color-primary-text);
}

.tier-badge {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.15rem 0.45rem;
  border-radius: var(--radius-xs);
  white-space: nowrap;
}

.tier-badge--core {
  color: var(--color-primary-text);
  background: var(--color-primary-soft);
}

.tier-badge--production {
  color: var(--color-text-secondary);
  background: var(--color-bg-hover);
}

.tier-badge--working {
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
}

.stack-cell-body {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.stack-name {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.3;
}

.stack-cat {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .filter-bar {
    gap: 0.4rem;
  }

  .filter-btn {
    padding: 0.375rem 0.7rem;
    font-size: 0.75rem;
  }
}
</style>
