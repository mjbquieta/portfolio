<script setup lang="ts">
import { reactive, ref, nextTick } from "vue";
import { useScrollReveal } from "../../composables/useScrollReveal";
import SocialIcons from "../icons/SocialIcons.vue";

const { isVisible, setTarget } = useScrollReveal();

const copiedValue = ref<string | null>(null);

const emailChannels = [
  {
    label: "Professional Email",
    value: "info@michaelquieta.com",
    href: "mailto:info@michaelquieta.com",
  },
  {
    label: "Personal Email",
    value: "mjbquieta@gmail.com",
    href: "mailto:mjbquieta@gmail.com",
  },
];

const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com/mjbquieta" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/michaelquieta",
  },
];

// Form state using reactive() per Vue 3.5 guidelines
const formData = reactive({
  name: "",
  email: "",
  message: "",
});

const fieldErrors = reactive({
  name: "",
  email: "",
  message: "",
});

const errorSummaryRef = ref<HTMLElement | null>(null);
const isSubmitting = ref(false);
const submitStatus = ref<"idle" | "success" | "error">("idle");

const copyText = async (value: string) => {
  try {
    await navigator.clipboard.writeText(value);
    copiedValue.value = value;
    setTimeout(() => {
      if (copiedValue.value === value) {
        copiedValue.value = null;
      }
    }, 1800);
  } catch {
    // Fallback silently
  }
};

const validateForm = () => {
  fieldErrors.name = formData.name.trim()
    ? ""
    : "Enter your name so I know who to reply to.";

  const emailTrimmed = formData.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailTrimmed) {
    fieldErrors.email = "Enter an email address.";
  } else if (!emailPattern.test(emailTrimmed)) {
    fieldErrors.email = "Enter a valid email address (for example, name@domain.com).";
  } else {
    fieldErrors.email = "";
  }

  fieldErrors.message =
    formData.message.trim().length >= 10
      ? ""
      : "Include a short note (at least 10 characters) about your project or question.";

  return !fieldErrors.name && !fieldErrors.email && !fieldErrors.message;
};

const getErrorEntries = () => {
  const entries: Array<{ id: string; message: string }> = [];
  if (fieldErrors.name) entries.push({ id: "contact-name", message: fieldErrors.name });
  if (fieldErrors.email) entries.push({ id: "contact-email", message: fieldErrors.email });
  if (fieldErrors.message) entries.push({ id: "contact-message", message: fieldErrors.message });
  return entries;
};

const handleSubmit = async () => {
  submitStatus.value = "idle";

  if (!validateForm()) {
    await nextTick();
    if (errorSummaryRef.value) {
      errorSummaryRef.value.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorSummaryRef.value.focus({ preventScroll: true });
    }
    return;
  }

  isSubmitting.value = true;

  try {
    const response = await fetch("https://formspree.io/f/mkooqkvn", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      }),
    });

    if (response.ok) {
      submitStatus.value = "success";
      formData.name = "";
      formData.email = "";
      formData.message = "";
    } else {
      submitStatus.value = "error";
    }
  } catch {
    submitStatus.value = "error";
  } finally {
    isSubmitting.value = false;
  }
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<template>
  <section
    id="contact"
    class="contact-section"
    :ref="(el) => setTarget(el as HTMLElement)"
  >
    <div class="container contact-container" :class="{ visible: isVisible }">
      <!-- Section Header -->
      <header class="editorial-header">
        <div class="editorial-index">
          <span class="editorial-index-num">04</span>
          <span>Contact</span>
        </div>
        <div>
          <h2 class="editorial-heading">
            Let's build something <em>built to last</em>
          </h2>
          <p class="editorial-lead">
            Open to senior engineering roles, architecture consulting, and
            select product builds. Reach out directly or send a short brief.
          </p>
        </div>
      </header>

      <div class="contact-grid">
        <!-- Direct Channels -->
        <div class="channels-col">
          <div class="status-note">
            <span class="status-indicator" aria-hidden="true"></span>
            <span>Available for new projects &amp; conversations</span>
          </div>

          <dl class="channel-list">
            <div
              v-for="item in emailChannels"
              :key="item.value"
              class="channel-row"
            >
              <dt class="channel-label">{{ item.label }}</dt>
              <dd class="channel-value-row">
                <a :href="item.href" class="channel-anchor">{{ item.value }}</a>
                <button
                  type="button"
                  class="copy-btn"
                  @click="copyText(item.value)"
                  :aria-label="`Copy ${item.value}`"
                >
                  {{ copiedValue === item.value ? "Copied" : "Copy" }}
                </button>
              </dd>
            </div>

            <div class="channel-row">
              <dt class="channel-label">Phone</dt>
              <dd class="channel-value-row">
                <a href="tel:+639065564152" class="channel-anchor">
                  +63 906 556 4152
                </a>
              </dd>
            </div>

            <div class="channel-row">
              <dt class="channel-label">Location</dt>
              <dd class="channel-plain">Cebu City, Philippines 6000 (UTC+8)</dd>
            </div>
          </dl>

          <div class="social-row">
            <span class="channel-label">Profiles</span>
            <div class="social-links">
              <a
                v-for="link in socialLinks"
                :key="link.name"
                :href="link.url"
                class="social-pill"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcons :icon="link.icon" :size="16" />
                <span>{{ link.name }}</span>
                <SocialIcons icon="external" :size="14" />
              </a>
            </div>
          </div>
        </div>

        <!-- Accessible Contact Form -->
        <div class="form-col">
          <form class="contact-form" novalidate @submit.prevent="handleSubmit">
            <!-- Focusable Error Summary -->
            <div
              v-if="getErrorEntries().length > 0"
              ref="errorSummaryRef"
              class="error-summary"
              role="alert"
              tabindex="-1"
              aria-labelledby="contact-error-summary-title"
            >
              <h3 id="contact-error-summary-title" class="error-summary-title">
                Please check the following fields
              </h3>
              <ul class="error-summary-list">
                <li v-for="err in getErrorEntries()" :key="err.id">
                  <a :href="`#${err.id}`">{{ err.message }}</a>
                </li>
              </ul>
            </div>

            <div class="form-group">
              <label for="contact-name" class="form-label">Name</label>
              <input
                id="contact-name"
                v-model="formData.name"
                type="text"
                autocomplete="name"
                class="form-input"
                :class="{ invalid: Boolean(fieldErrors.name) }"
                :aria-invalid="Boolean(fieldErrors.name)"
                :aria-describedby="fieldErrors.name ? 'contact-name-error' : undefined"
                placeholder="Jane Reyes"
                required
                @input="fieldErrors.name && (fieldErrors.name = '')"
              />
              <p v-if="fieldErrors.name" id="contact-name-error" class="field-error">
                {{ fieldErrors.name }}
              </p>
            </div>

            <div class="form-group">
              <label for="contact-email" class="form-label">Email</label>
              <input
                id="contact-email"
                v-model="formData.email"
                type="email"
                autocomplete="email"
                class="form-input"
                :class="{ invalid: Boolean(fieldErrors.email) }"
                :aria-invalid="Boolean(fieldErrors.email)"
                :aria-describedby="fieldErrors.email ? 'contact-email-error' : undefined"
                placeholder="jane@company.com"
                required
                @input="fieldErrors.email && (fieldErrors.email = '')"
              />
              <p v-if="fieldErrors.email" id="contact-email-error" class="field-error">
                {{ fieldErrors.email }}
              </p>
            </div>

            <div class="form-group">
              <label for="contact-message" class="form-label">Message</label>
              <textarea
                id="contact-message"
                v-model="formData.message"
                class="form-input form-textarea"
                :class="{ invalid: Boolean(fieldErrors.message) }"
                :aria-invalid="Boolean(fieldErrors.message)"
                :aria-describedby="fieldErrors.message ? 'contact-message-error' : undefined"
                placeholder="Tell me about the project, timeline, or role you have in mind."
                rows="5"
                required
                @input="fieldErrors.message && (fieldErrors.message = '')"
              ></textarea>
              <p
                v-if="fieldErrors.message"
                id="contact-message-error"
                class="field-error"
              >
                {{ fieldErrors.message }}
              </p>
            </div>

            <div class="form-footer">
              <button
                type="submit"
                class="submit-btn"
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting">Sending message…</span>
                <span v-else>Send Message</span>
              </button>

              <p
                v-if="submitStatus === 'success'"
                class="status-banner status-banner--success"
                role="status"
                aria-live="polite"
              >
                Message sent. Thanks for reaching out. I'll get back to you soon.
              </p>

              <p
                v-else-if="submitStatus === 'error'"
                class="status-banner status-banner--error"
                role="alert"
              >
                Couldn't send right now. Please email
                <a href="mailto:info@michaelquieta.com">info@michaelquieta.com</a>
                directly.
              </p>
            </div>
          </form>
        </div>
      </div>

      <!-- Minimal Architectural Footer -->
      <footer class="footer">
        <div class="footer-left">
          <span class="footer-copyright">
            &copy; {{ new Date().getFullYear() }} Michael John Quieta
          </span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span class="footer-location">Cebu City, Philippines</span>
        </div>

        <button type="button" class="back-top-btn" @click="scrollToTop">
          <span>Back to top</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </button>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: var(--section-py) 0 0;
}

.contact-container {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow);
}

.contact-container.visible {
  opacity: 1;
  transform: translateY(0);
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: start;
  padding-bottom: clamp(3.5rem, 6vw, 5rem);
}

@media (max-width: 860px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}

/* Status Note */
.status-note {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem 0.875rem;
  margin-bottom: 2rem;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-secondary);
}

.status-indicator {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-success);
  flex-shrink: 0;
}

/* Direct Channels */
.channel-list {
  display: flex;
  flex-direction: column;
  margin-bottom: 2rem;
}

.channel-row {
  padding: 1rem 0;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.channel-row:last-child {
  border-bottom: 1px solid var(--color-border);
}

.channel-label {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.channel-value-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.channel-anchor {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text);
  word-break: break-word;
}

.channel-anchor:hover {
  color: var(--color-primary-text);
}

.channel-plain {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
}

.copy-btn {
  flex-shrink: 0;
  padding: 0.25rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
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

/* Social Pills */
.social-row {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 40px;
  padding: 0.5rem 0.875rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background-color var(--transition-fast);
}

.social-pill:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
  background: var(--color-bg-hover);
}

/* Contact Form */
.form-col {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.error-summary {
  padding: 1rem 1.125rem;
  background: var(--color-error-soft);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-sm);
  scroll-margin-top: calc(var(--header-height) + 1.5rem);
}

.error-summary-title {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-error);
  margin-bottom: 0.5rem;
}

.error-summary-list {
  padding-left: 1.125rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.8125rem;
  color: var(--color-text);
}

.error-summary-list a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

.form-input {
  width: 100%;
  padding: 0.75rem 0.9rem;
  font-size: 0.9375rem;
  font-family: inherit;
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  scroll-margin-top: calc(var(--header-height) + 2rem);
  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.form-input::placeholder {
  color: var(--color-text-muted);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.form-input.invalid {
  border-color: var(--color-error);
}

.form-textarea {
  resize: vertical;
  min-height: 132px;
  line-height: 1.6;
}

.field-error {
  font-size: 0.8125rem;
  color: var(--color-error);
}

.form-footer {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding-top: 0.25rem;
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0.75rem 1.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-cta-text);
  background: var(--color-cta-bg);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  transition:
    background-color var(--transition-fast),
    opacity var(--transition-fast);
}

.submit-btn:hover:not(:disabled) {
  background: var(--color-cta-bg-hover);
}

.status-banner {
  padding: 0.75rem 0.9rem;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  line-height: 1.5;
}

.status-banner--success {
  background: var(--color-success-soft);
  color: var(--color-success);
  border: 1px solid currentColor;
}

.status-banner--error {
  background: var(--color-error-soft);
  color: var(--color-error);
  border: 1px solid currentColor;
}

.status-banner--error a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Footer */
.footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 2rem 0 2.5rem;
  border-top: 1px solid var(--color-border);
}

.footer-left {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.footer-sep {
  color: var(--color-border-strong);
}

.back-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 36px;
  padding: 0.25rem 0.5rem;
  background: transparent;
  border: none;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.back-top-btn:hover {
  color: var(--color-text);
}
</style>
