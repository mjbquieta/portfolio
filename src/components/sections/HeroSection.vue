<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import SocialIcons from "../icons/SocialIcons.vue";

const isLoaded = ref(false);
const showEmailDropdown = ref(false);
const copiedEmail = ref<string | null>(null);
const emailMenuRef = ref<HTMLElement | null>(null);

const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com/mjbquieta" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/michaelquieta",
  },
];

const emailOptions = [
  { label: "Work", email: "info@michaelquieta.com" },
  { label: "Personal", email: "mjbquieta@gmail.com" },
];

const heroFacts = [
  {
    label: "Experience",
    value: "11+ Years",
    detail: "Shipping production software since 2014",
  },
  {
    label: "Domains",
    value: "Healthcare, Banking & AI",
    detail: "HIPAA-aware RAG pipelines & financial systems",
  },
  {
    label: "Core Craft",
    value: "Full-Stack, Mobile & Cloud",
    detail: "TypeScript, Vue, React Native, NestJS, AWS/GCP",
  },
];

const toggleEmailDropdown = () => {
  showEmailDropdown.value = !showEmailDropdown.value;
};

const closeEmailDropdown = () => {
  showEmailDropdown.value = false;
};

const copyEmail = async (email: string) => {
  try {
    await navigator.clipboard.writeText(email);
    copiedEmail.value = email;
    setTimeout(() => {
      if (copiedEmail.value === email) {
        copiedEmail.value = null;
      }
    }, 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
};

const handleDocumentClick = (event: MouseEvent) => {
  if (
    showEmailDropdown.value &&
    emailMenuRef.value &&
    !emailMenuRef.value.contains(event.target as Node)
  ) {
    closeEmailDropdown();
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape" && showEmailDropdown.value) {
    closeEmailDropdown();
  }
};

const scrollToSection = (href: string) => {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

onMounted(() => {
  requestAnimationFrame(() => {
    isLoaded.value = true;
  });
  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener("click", handleDocumentClick);
  document.removeEventListener("keydown", handleKeydown);
});
</script>

<template>
  <section id="hero" class="hero-section">
    <div class="container hero-container" :class="{ loaded: isLoaded }">
      <div class="hero-grid">
        <!-- Editorial Copy Column -->
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="kicker-location">Cebu City, Philippines</span>
            <span class="kicker-sep" aria-hidden="true">·</span>
            <span>Senior Full-Stack &amp; Cloud Engineer</span>
          </p>

          <h1 class="hero-title">
            Michael John Quieta
          </h1>

          <p class="hero-headline-sub">
            Designing and engineering resilient <em>web, mobile, and AI-powered systems</em> built for long-term scale.
          </p>

          <p class="hero-description">
            Over 11 years delivering full-stack software across
            <strong>healthcare</strong>, <strong>banking</strong>, and
            <strong>modern SaaS</strong>, spanning React Native mobile apps,
            NestJS backends, HIPAA-compliant LLM workflows, and AWS/GCP
            infrastructure.
          </p>

          <!-- Primary & Secondary Actions -->
          <div class="hero-cta">
            <button
              type="button"
              class="btn btn-primary"
              @click="scrollToSection('#projects')"
            >
              <span>Selected Work</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              class="btn btn-secondary"
              @click="scrollToSection('#contact')"
            >
              <span>Get in Touch</span>
            </button>
          </div>

          <!-- Direct Channels -->
          <div class="hero-links">
            <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.url"
              class="channel-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcons :icon="link.icon" :size="16" />
              <span>{{ link.name }}</span>
            </a>

            <!-- Accessible Email Popover -->
            <div ref="emailMenuRef" class="email-menu">
              <button
                type="button"
                class="channel-link"
                :aria-expanded="showEmailDropdown"
                aria-controls="hero-email-popover"
                @click="toggleEmailDropdown"
              >
                <SocialIcons icon="email" :size="16" />
                <span>Email</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="chevron"
                  :class="{ open: showEmailDropdown }"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div
                v-if="showEmailDropdown"
                id="hero-email-popover"
                class="email-popover"
                role="region"
                aria-label="Email addresses"
              >
                <div
                  v-for="option in emailOptions"
                  :key="option.email"
                  class="email-row"
                >
                  <a
                    :href="`mailto:${option.email}`"
                    class="email-link"
                    @click="closeEmailDropdown"
                  >
                    <span class="email-label">{{ option.label }}</span>
                    <span class="email-address">{{ option.email }}</span>
                  </a>
                  <button
                    type="button"
                    class="copy-btn"
                    @click="copyEmail(option.email)"
                    :aria-label="`Copy ${option.email}`"
                  >
                    {{ copiedEmail === option.email ? "Copied" : "Copy" }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Editorial Portrait Card -->
        <aside class="hero-portrait-col" aria-label="Profile overview">
          <figure class="portrait-frame">
            <div class="portrait-media">
              <img
                src="/images/profile.png"
                alt="Illustrated portrait of Michael John Quieta"
                class="portrait-image"
                width="440"
                height="440"
              />
            </div>
            <figcaption class="portrait-caption">
              <div class="caption-item">
                <span class="caption-key">Current Role</span>
                <span class="caption-val">HealthcareGPS Inc.</span>
              </div>
              <div class="caption-item caption-item--right">
                <span class="caption-key">Focus</span>
                <span class="caption-val">Full-Stack · DevSecOps</span>
              </div>
            </figcaption>
          </figure>
        </aside>
      </div>

      <!-- Architectural Summary Ledger -->
      <dl class="hero-ledger">
        <div
          v-for="fact in heroFacts"
          :key="fact.label"
          class="ledger-item"
        >
          <dt class="ledger-label">{{ fact.label }}</dt>
          <dd class="ledger-value">{{ fact.value }}</dd>
          <dd class="ledger-detail">{{ fact.detail }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding: calc(var(--header-height) + clamp(3rem, 6vw, 5.5rem)) 0
    clamp(3.5rem, 6vw, 5rem);
  border-bottom: 1px solid var(--color-border);
}

.hero-container {
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow);
}

.hero-container.loaded {
  opacity: 1;
  transform: translateY(0);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: center;
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}

/* Kicker */
.hero-kicker {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}

.kicker-location {
  color: var(--color-primary-text);
}

.kicker-sep {
  color: var(--color-border-strong);
}

@media (max-width: 520px) {
  .hero-kicker {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }

  .kicker-sep {
    display: none;
  }
}

/* Display Title */
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 5.8vw, 4.5rem);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.04;
  color: var(--color-text);
  margin-bottom: 1.25rem;
}

.hero-headline-sub {
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 2.3vw, 1.75rem);
  font-weight: 400;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--color-text-secondary);
  max-width: 38ch;
  margin-bottom: 1.25rem;
}

.hero-headline-sub em {
  font-style: italic;
  color: var(--color-text);
}

.hero-description {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
  max-width: 54ch;
  margin-bottom: 2rem;
}

.hero-description strong {
  color: var(--color-text);
  font-weight: 500;
}

/* CTA Buttons */
.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.75rem 1.375rem;
  font-size: 0.9375rem;
  font-weight: 500;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.btn-primary {
  background: var(--color-cta-bg);
  color: var(--color-cta-text);
}

.btn-primary:hover {
  background: var(--color-cta-bg-hover);
}

.btn-primary svg {
  transition: transform var(--transition-fast);
}

.btn-primary:hover svg {
  transform: translateX(3px);
}

.btn-secondary {
  background: transparent;
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.btn-secondary:hover {
  background: var(--color-bg-hover);
  border-color: var(--color-text-muted);
}

@media (max-width: 480px) {
  .hero-cta {
    flex-direction: column;
  }

  .hero-cta .btn {
    width: 100%;
  }
}

/* Channel Links */
.hero-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}

.channel-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 36px;
  background: transparent;
  border: none;
  padding: 0.25rem 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.channel-link:hover {
  color: var(--color-text);
}

.chevron {
  transition: transform var(--transition-fast);
}

.chevron.open {
  transform: rotate(180deg);
}

/* Email Popover */
.email-menu {
  position: relative;
}

.email-popover {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  min-width: 280px;
  max-width: calc(100vw - 2.5rem);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  padding: 0.375rem;
  box-shadow: var(--shadow-popover);
  z-index: 30;
}

@media (max-width: 520px) {
  .email-popover {
    left: auto;
    right: 0;
    min-width: 0;
    width: min(280px, calc(100vw - 2.5rem));
  }
}

.email-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 0.625rem;
  border-radius: var(--radius-sm);
  transition: background-color var(--transition-fast);
}

.email-row:hover {
  background: var(--color-bg-hover);
}

.email-link {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.email-label {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
}

.email-address {
  font-size: 0.875rem;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
}

.copy-btn {
  flex-shrink: 0;
  padding: 0.3rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast);
}

.copy-btn:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

/* Portrait Frame */
.hero-portrait-col {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .hero-portrait-col {
    justify-content: flex-start;
  }
}

.portrait-frame {
  width: 100%;
  max-width: 360px;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-subtle);
}

.portrait-media {
  aspect-ratio: 1 / 1;
  background: #143662;
  overflow: hidden;
}

.portrait-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.portrait-caption {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.875rem 1rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
}

.caption-item {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.caption-item--right {
  text-align: right;
}

.caption-key {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.caption-val {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text);
}

/* Summary Ledger */
.hero-ledger {
  margin-top: clamp(3rem, 5vw, 4.5rem);
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .hero-ledger {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding-top: 1.5rem;
  }
}

.ledger-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.ledger-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.ledger-value {
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: 400;
  letter-spacing: -0.015em;
  color: var(--color-text);
}

.ledger-detail {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}
</style>
