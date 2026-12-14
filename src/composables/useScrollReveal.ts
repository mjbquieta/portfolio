import { ref, onMounted, onUnmounted, type Ref } from "vue";

// Composable for gentle one-time scroll reveals that respect reduced-motion
export function useScrollReveal(options: IntersectionObserverInit = {}) {
  const isVisible = ref(false);
  const target: Ref<HTMLElement | null> = ref(null);
  let observer: IntersectionObserver | null = null;

  const defaultOptions: IntersectionObserverInit = {
    threshold: 0.05,
    rootMargin: "0px 0px -24px 0px",
    ...options,
  };

  const setTarget = (el: HTMLElement | null) => {
    target.value = el;
  };

  onMounted(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      isVisible.value = true;
      return;
    }

    requestAnimationFrame(() => {
      if (!target.value) {
        isVisible.value = true;
        return;
      }

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isVisible.value = true;
            observer?.unobserve(entry.target);
          }
        }
      }, defaultOptions);

      observer.observe(target.value);
    });
  });

  onUnmounted(() => {
    observer?.disconnect();
  });

  return {
    isVisible,
    target,
    setTarget,
  };
}
