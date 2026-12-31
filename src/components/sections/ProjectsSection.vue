<script setup lang="ts">
import { ref } from "vue";
import { useScrollReveal } from "../../composables/useScrollReveal";
import SocialIcons from "../icons/SocialIcons.vue";

interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  domainLabel: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  highlights: string[];
  liveUrl: string | null;
  playStoreUrl: string | null;
  githubUrl: string | null;
}

const { isVisible, setTarget } = useScrollReveal();

const projects: PortfolioProject[] = [
  {
    id: "bodily",
    index: "01",
    title: "Bodily",
    domainLabel: "bodily.michaelquieta.com",
    category: "Nutrition & Fitness · Web App",
    description:
      "A nutrition planner and macro ledger built for dieting and bodybuilding. Calculates daily calorie and macro targets, projects target weight across custom check-in intervals, and generates realistic whole-food baskets from an admin-managed nutrifacts catalog.",
    technologies: [
      "TypeScript",
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Drizzle ORM",
      "PostgreSQL",
      "Zod",
      "Vercel",
    ],
    image: "/images/bodily.png",
    imageAlt: "Bodily nutrition planner and macro ledger web application",
    highlights: [
      "TDEE & Macro Calculator: Supports Mifflin-St Jeor and Katch-McArdle (body fat %) with metric/imperial toggles and cut, maintain, or bulk presets.",
      "Flexible Check-in Projections: Adjust daily protein, carbs, and fats to project target weight across weekly, bi-weekly, monthly, or custom intervals.",
      "Whole-Food Basket Solver: Scales everyday foods with realistic portion bounds, natural units, measurement labels (uncooked, cooked, dry), and instant swaps.",
      "Local-First Experience: Profiles, macro adjustments, and predicted vs. actual check-in logs stay instant and private in the browser with no signup required.",
      "Nutrifacts Admin Console: Password-protected catalog manager supporting portion bounds, weighing states, and bulk CSV imports.",
    ],
    liveUrl: "https://bodily.michaelquieta.com",
    playStoreUrl: null,
    githubUrl: null,
  },
  {
    id: "prospera",
    index: "02",
    title: "Prospera",
    domainLabel: "prospera.michaelquieta.com",
    category: "Personal Finance · Web App",
    description:
      "A personal finance application designed to track multiple income streams, categorize day-to-day spending, and maintain practical monthly budgets without unnecessary clutter.",
    technologies: ["Nuxt", "Tailwind CSS", "NestJS", "PostgreSQL", "Docker", "Nginx"],
    image: "/images/prospera.png",
    imageAlt: "Prospera personal finance web application landing screen",
    highlights: [
      "Multi-source income tracking with clear monthly rollups",
      "Fast expense logging and custom category organization",
      "Flexible personal budgets with real-time spending visibility",
    ],
    liveUrl: "https://prospera.michaelquieta.com",
    playStoreUrl: null,
    githubUrl: "https://github.com/mjbquieta/money-tracker",
  },
  {
    id: "matchly",
    index: "03",
    title: "Matchly",
    domainLabel: "matchly.michaelquieta.com",
    category: "Sports Operations · Web App",
    description:
      "A multi-club, multi-sport live queueing platform for badminton and pickleball. Combines skill-band matchmaking, paddle stacking, fairness rotation, and real-time TV and phone displays players can follow from across the gym without logging in.",
    technologies: [
      "TypeScript",
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Drizzle ORM",
      "PostgreSQL",
      "Better Auth",
      "Docker",
      "Turborepo",
    ],
    image: "/images/matchly.png",
    imageAlt: "Matchly multi-sport live queueing platform for badminton and pickleball",
    highlights: [
      "Multi-Sport Native: Built for badminton (21-pt) and pickleball (11-pt) with sport-specific court geometry, colors, and queueing flows.",
      "Skill-Band Queueing & Fairness Rotation: Matches waiting players across configurable 7-tier or 4-tier skill scales with repeat-pairing penalties and latecomer offsets.",
      "Paddle Stacking: Groups foursomes for fast open play, highlights 4/4 ready stacks, and promotes the next group straight to an open court.",
      "Live TV & Phone Display: Zero-login 6-character session codes and QR links stream Now Playing and On Deck updates in real time via SSE and PostgreSQL LISTEN/NOTIFY.",
      "Multi-Club Workspace: Club onboarding, per-sport player skill rosters, live session controls, and match history.",
    ],
    liveUrl: "https://matchly.michaelquieta.com",
    playStoreUrl: null,
    githubUrl: "https://github.com/mjbquieta/badminton-mobile-app",
  },
  {
    id: "timely",
    index: "04",
    title: "Timely",
    domainLabel: "timelyph.com",
    category: "Workforce SaaS · Web, Mobile & Biometrics",
    description:
      "An end-to-end workforce attendance platform uniting web dashboards, a React Native mobile client, and hardware biometric terminals (fingerprint, face recognition, and RFID) for verified employee time tracking.",
    technologies: [
      "Nuxt",
      "React Native",
      "NestJS",
      "PostgreSQL",
      "Tailwind CSS",
      "Docker",
      "Nginx",
    ],
    image: "/images/timely.png",
    imageAlt: "Timely workforce attendance and biometric time tracking platform",
    highlights: [
      "Face + Location Time In combining facial verification and live GPS in a single punch",
      "Configurable geofencing restricting valid clock-ins to approved work sites",
      "Direct hardware integration with fingerprint, face recognition, and RFID terminals",
      "Cross-platform mobile app for remote clock-ins and attendance history",
      "Real-time multi-branch attendance dashboard and shift reporting",
    ],
    liveUrl: "https://timelyph.com",
    playStoreUrl: null,
    githubUrl: null,
  },
];

const expandedProjects = ref<Set<string>>(new Set());
const MAX_HIGHLIGHTS = 3;

const toggleExpanded = (id: string) => {
  const next = new Set(expandedProjects.value);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  expandedProjects.value = next;
};
</script>

<template>
  <section
    id="projects"
    class="projects-section"
    :ref="(el) => setTarget(el as HTMLElement)"
  >
    <div class="container projects-container" :class="{ visible: isVisible }">
      <!-- Section Header -->
      <header class="editorial-header">
        <div class="editorial-index">
          <span class="editorial-index-num">01</span>
          <span>Selected Work</span>
        </div>
        <div>
          <h2 class="editorial-heading">
            Production systems &amp; <em>independent builds</em>
          </h2>
          <p class="editorial-lead">
            A focused selection of web, mobile, and full-stack products designed
            and shipped end-to-end, covering database architecture, APIs, and
            responsive interfaces.
          </p>
        </div>
      </header>

      <!-- Case Study Rows -->
      <div class="case-list">
        <article
          v-for="project in projects"
          :key="project.id"
          class="case-row"
        >
          <!-- Visual Frame -->
          <div class="case-media-col">
            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="browser-frame"
              :aria-label="`Open ${project.title} live site`"
            >
              <div class="browser-bar" aria-hidden="true">
                <span class="browser-dots">
                  <span class="dot"></span>
                  <span class="dot"></span>
                  <span class="dot"></span>
                </span>
                <span class="browser-url">{{ project.domainLabel }}</span>
              </div>
              <div class="browser-viewport">
                <img
                  :src="project.image"
                  :alt="project.imageAlt"
                  class="project-image"
                  loading="lazy"
                />
              </div>
            </a>

            <div v-else class="browser-frame">
              <div class="browser-bar" aria-hidden="true">
                <span class="browser-dots">
                  <span class="dot"></span>
                  <span class="dot"></span>
                  <span class="dot"></span>
                </span>
                <span class="browser-url">{{ project.domainLabel }}</span>
              </div>
              <div class="browser-viewport">
                <img
                  :src="project.image"
                  :alt="project.imageAlt"
                  class="project-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <!-- Editorial Case Details -->
          <div class="case-body-col">
            <div class="case-meta">
              <span class="case-num">{{ project.index }}</span>
              <span class="case-sep" aria-hidden="true">/</span>
              <span class="case-category">{{ project.category }}</span>
            </div>

            <h3 class="case-title">{{ project.title }}</h3>
            <p class="case-description">{{ project.description }}</p>

            <!-- Capabilities -->
            <ul class="case-highlights">
              <li
                v-for="highlight in expandedProjects.has(project.id)
                  ? project.highlights
                  : project.highlights.slice(0, MAX_HIGHLIGHTS)"
                :key="highlight"
              >
                <span class="bullet-dot" aria-hidden="true"></span>
                <span>{{ highlight }}</span>
              </li>
            </ul>

            <button
              v-if="project.highlights.length > MAX_HIGHLIGHTS"
              type="button"
              class="expand-btn"
              :aria-expanded="expandedProjects.has(project.id)"
              @click="toggleExpanded(project.id)"
            >
              <span>
                {{
                  expandedProjects.has(project.id)
                    ? "Show fewer details"
                    : `Show ${project.highlights.length - MAX_HIGHLIGHTS} more details`
                }}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="expand-icon"
                :class="{ rotated: expandedProjects.has(project.id) }"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <!-- Tech Stack -->
            <ul class="tech-list" aria-label="Technologies used">
              <li
                v-for="tech in project.technologies"
                :key="tech"
                class="tech-tag"
              >
                {{ tech }}
              </li>
            </ul>

            <!-- Labeled Links -->
            <div class="case-actions">
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="action-link action-link--primary"
              >
                <span>Live Site</span>
                <SocialIcons icon="external" :size="15" />
              </a>

              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="action-link"
              >
                <SocialIcons icon="github" :size="15" />
                <span>Source Code</span>
              </a>

              <a
                v-if="project.playStoreUrl"
                :href="project.playStoreUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="action-link"
              >
                <SocialIcons icon="playstore" :size="15" />
                <span>Android Build</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  padding: var(--section-py) 0;
  border-bottom: 1px solid var(--color-border);
}

.projects-container {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow);
}

.projects-container.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Case Study Rows */
.case-list {
  display: flex;
  flex-direction: column;
}

.case-row {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: start;
  padding: 3rem 0;
  border-bottom: 1px solid var(--color-border);
}

.case-row:first-child {
  padding-top: 0;
}

.case-row:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

@media (max-width: 920px) {
  .case-row {
    grid-template-columns: 1fr;
    gap: 1.75rem;
    padding: 2.5rem 0;
  }
}

/* Browser Showcase Frame */
.browser-frame {
  display: block;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-subtle);
  transition: border-color var(--transition-normal);
}

a.browser-frame:hover {
  border-color: var(--color-border-strong);
}

.browser-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.625rem 0.875rem;
  background: var(--color-bg-subtle);
  border-bottom: 1px solid var(--color-border);
}

.browser-dots {
  display: inline-flex;
  gap: 5px;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-border-strong);
}

.browser-url {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.browser-viewport {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-bg-subtle);
}

.project-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 420ms var(--ease-out);
}

a.browser-frame:hover .project-image {
  transform: scale(1.02);
}

/* Case Details */
.case-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 0.625rem;
}

.case-num {
  color: var(--color-primary-text);
  font-weight: 500;
}

.case-sep {
  color: var(--color-border-strong);
}

.case-title {
  font-family: var(--font-display);
  font-size: clamp(1.625rem, 2.5vw, 2.125rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--color-text);
  margin-bottom: 0.875rem;
}

.case-description {
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
  margin-bottom: 1.25rem;
}

/* Highlights */
.case-highlights {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.875rem;
}

.case-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--color-text-secondary);
}

.bullet-dot {
  flex-shrink: 0;
  width: 4px;
  height: 4px;
  margin-top: 0.58rem;
  border-radius: 1px;
  background: var(--color-primary-text);
}

.expand-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0;
  margin-bottom: 1.25rem;
  background: transparent;
  border: none;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-primary-text);
  transition: opacity var(--transition-fast);
}

.expand-btn:hover {
  opacity: 0.8;
}

.expand-icon {
  transition: transform var(--transition-fast);
}

.expand-icon.rotated {
  transform: rotate(180deg);
}

/* Tech Stack */
.tech-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin-top: 0.75rem;
  margin-bottom: 1.5rem;
}

.tech-tag {
  padding: 0.25rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  background: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  white-space: nowrap;
}

/* Links */
.case-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
}

.action-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0.5rem 0.875rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background-color var(--transition-fast);
}

.action-link:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
  background: var(--color-bg-hover);
}

.action-link--primary {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.action-link--primary:hover {
  border-color: var(--color-primary-border);
  color: var(--color-primary-text);
  background: var(--color-primary-soft);
}
</style>
