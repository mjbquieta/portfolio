<script setup lang="ts">
import { useScrollReveal } from "../../composables/useScrollReveal";

const { isVisible, setTarget } = useScrollReveal();

const principles = [
  {
    num: "01",
    title: "Maintainable Engineering",
    detail: "Clear architecture, strict typing, and tests that age well.",
  },
  {
    num: "02",
    title: "Security by Default",
    detail: "DevSecOps habits built for HIPAA and regulated banking data.",
  },
  {
    num: "03",
    title: "Cloud-Native Operations",
    detail: "Zero-downtime migrations, CI/CD, and multi-cloud AWS & GCP.",
  },
  {
    num: "04",
    title: "Web & Mobile Delivery",
    detail: "Consistent user experience across Nuxt, React, and React Native.",
  },
];

const timeline = [
  {
    period: "2023 - Present",
    role: "Full Stack Developer / DevSecOps",
    company: "HealthcareGPS Inc.",
    description:
      "Building AI-powered healthcare platforms integrating LLMs and Pinecone vector databases for health plan recommendations. Implementing RAG pipelines, prompt engineering, and HIPAA-compliant backend services with NestJS and PostgreSQL.",
  },
  {
    period: "2023 - 2024",
    role: "Full Stack Developer / AWS Cloud Engineer",
    company: "YourWayHome LLC",
    description:
      "Architected cloud infrastructure on AWS, automated CI/CD delivery pipelines, and led zero-downtime migrations of legacy production applications.",
  },
  {
    period: "2016 - 2023",
    role: "Software Engineer / Senior DevOps",
    company: "Vauldex Technologies Inc.",
    description:
      "Led full-stack product engineering across Scala, Java, and Vue.js while designing serverless and containerized architectures spanning AWS and Google Cloud.",
  },
  {
    period: "2014 - 2016",
    role: "PHP Developer",
    company: "IXBASE",
    description:
      "Built accounting and payroll platforms for cooperative banking institutions with secure RESTful API integrations.",
  },
];
</script>

<template>
  <section
    id="about"
    class="about-section"
    :ref="(el) => setTarget(el as HTMLElement)"
  >
    <div class="container about-container" :class="{ visible: isVisible }">
      <!-- Section Header -->
      <header class="editorial-header">
        <div class="editorial-index">
          <span class="editorial-index-num">02</span>
          <span>Background</span>
        </div>
        <div>
          <h2 class="editorial-heading">
            Eleven years across <em>regulated industries</em> &amp; modern stacks
          </h2>
          <p class="editorial-lead">
            Based in Cebu City, Philippines. Partnering with teams to build
            software where reliability, security, and clarity matter.
          </p>
        </div>
      </header>

      <div class="about-grid">
        <!-- Biography & Principles -->
        <div class="about-bio-col">
          <div class="about-prose">
            <p>
              I'm Michael John, a senior full-stack software engineer with over
              <strong>11 years of production experience</strong>. Much of my
              career has centered on systems with real stakes: healthcare
              platforms helping people choose coverage, and banking tools
              handling sensitive financial workflows.
            </p>

            <p>
              My engineering path started in PHP and matured through Java,
              Scala, and modern TypeScript ecosystems across web and
              <strong>React Native</strong> mobile applications. I care deeply
              about writing software that stays readable, secure, and operable
              long after the initial launch.
            </p>

            <p>
              Today, my focus is on <strong>AI and LLM systems</strong> for
              healthcare, building retrieval-augmented generation (RAG)
              pipelines, vector search with Pinecone, and DevSecOps practices
              that keep cloud deployments predictable and compliant.
            </p>
          </div>

          <div class="principles-grid" aria-label="Engineering principles">
            <div
              v-for="item in principles"
              :key="item.num"
              class="principle-card"
            >
              <span class="principle-num">{{ item.num }}</span>
              <h3 class="principle-title">{{ item.title }}</h3>
              <p class="principle-detail">{{ item.detail }}</p>
            </div>
          </div>
        </div>

        <!-- Career Ledger -->
        <div class="about-ledger-col">
          <h3 class="ledger-heading">Experience</h3>

          <ol class="experience-list">
            <li
              v-for="item in timeline"
              :key="`${item.company}-${item.period}`"
              class="experience-row"
            >
              <div class="experience-top">
                <span class="experience-period">{{ item.period }}</span>
                <span class="experience-company">{{ item.company }}</span>
              </div>
              <h4 class="experience-role">{{ item.role }}</h4>
              <p class="experience-desc">{{ item.description }}</p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  padding: var(--section-py) 0;
  border-bottom: 1px solid var(--color-border);
}

.about-container {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow);
}

.about-container.visible {
  opacity: 1;
  transform: translateY(0);
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: start;
}

@media (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

/* Biography */
.about-prose {
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
  margin-bottom: 2.25rem;
}

.about-prose p {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-text-secondary);
}

.about-prose strong {
  color: var(--color-text);
  font-weight: 500;
}

/* Hairline Principles Grid */
.principles-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

@media (max-width: 520px) {
  .principles-grid {
    grid-template-columns: 1fr;
  }
}

.principle-card {
  padding: 1.25rem;
  background: var(--color-bg-elevated);
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.principle-num {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-primary-text);
  letter-spacing: 0.06em;
}

.principle-title {
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.principle-detail {
  font-size: 0.8125rem;
  line-height: 1.55;
  color: var(--color-text-secondary);
}

/* Experience Ledger */
.ledger-heading {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.experience-list {
  list-style: none;
  display: flex;
  flex-direction: column;
}

.experience-row {
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.experience-row:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.experience-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-bottom: 0.45rem;
}

.experience-period {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--color-primary-text);
}

.experience-company {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.experience-role {
  font-family: var(--font-sans);
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 0.5rem;
  line-height: 1.35;
}

.experience-desc {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
}
</style>
