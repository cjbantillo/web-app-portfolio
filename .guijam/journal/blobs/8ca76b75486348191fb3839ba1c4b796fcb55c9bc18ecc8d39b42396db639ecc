<template>
  <section class="hero is-visible" :class="{ entered }" :style="parallaxStyle">
    <div class="hero-background">
      <img src="/src/assets/_DSC7428.JPG" alt="" class="hero-bg-image" style="position:absolute;top:0;left:0;width:100%;height:100%;min-width:100%;object-fit:cover;object-position:25% center;transform:none" />
      <div class="hero-overlay"></div>
      <div class="hero-grain" aria-hidden="true"></div>
    </div>

    <Transition name="hero-content">
      <div class="container hero-inner" v-show="!isModalOpen">
        <div class="right-content">
          <!-- Text Card -->
          <div class="text-card stage stage-1">
            <span class="card-shine" aria-hidden="true"></span>
            <p class="hero-eyebrow">
              <span class="status-dot" aria-hidden="true"></span>
              <span class="typewriter-text">{{ currentTitle }}</span><span class="cursor">|</span>
            </p>
            <h1 class="hero-name" aria-label="Christian James Bantillo">
              <span class="name-mask" v-for="(word, i) in nameWords" :key="word" aria-hidden="true">
                <span class="name-word" :style="{ transitionDelay: `${0.25 + i * 0.1}s` }">{{ word }}</span>
              </span>
            </h1>
            <p class="hero-desc stage stage-2">
              Building elegant digital solutions with cutting-edge technology and creative problem-solving. I am a recent graduate of BSIT at Caraga State University, passionate about creating seamless and efficient web applications.
            </p>
          </div>

          <!-- Global Navigation Pill -->
          <nav class="nav-pill stage stage-3" aria-label="Sections">
            <button
              v-for="item in navItems"
              :key="item.id"
              class="nav-btn"
              v-magnetic="0.25"
              @click="$emit('open-modal', item.id)"
            >
              {{ item.label }}
            </button>
          </nav>
        </div>
      </div>
    </Transition>

  </section>
</template>

<script>
export default {
  name: "Hero",
  props: {
    isModalOpen: { type: Boolean, default: false },
    // false while the intro loader is still on screen
    ready: { type: Boolean, default: true },
  },
  emits: ["open-modal"],
  data() {
    return {
      titles: [
        "Software Developer",
        "IT Lecturer",
        "Frontend Developer",
        "Tech Enthusiast",
        "Learning by doing",
      ],
      nameWords: ["Christian", "James", "Bantillo"],
      navItems: [
        { id: "about", label: "About" },
        { id: "resume", label: "Resume" },
        { id: "projects", label: "Projects" },
        { id: "expertise", label: "Expertise" },
        { id: "contact", label: "Contact" },
      ],
      currentTitle: "",
      titleIndex: 0,
      charIndex: 0,
      isDeleting: false,
      entered: false,
      px: 0,
      py: 0,
    };
  },
  computed: {
    parallaxStyle() {
      return { "--px": this.px, "--py": this.py };
    },
  },
  watch: {
    ready: {
      immediate: true,
      handler(isReady) {
        if (!isReady || this.entered) return;
        // Let the intro curtain clear before the hero animates in
        requestAnimationFrame(() => requestAnimationFrame(() => (this.entered = true)));
      },
    },
  },
  mounted() {
    this.typeTimer = setTimeout(() => this.typeEffect(), 900);
    const motionOK =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionOK) window.addEventListener("pointermove", this.onPointerMove, { passive: true });
  },
  beforeUnmount() {
    clearTimeout(this.typeTimer);
    cancelAnimationFrame(this.parallaxRaf);
    window.removeEventListener("pointermove", this.onPointerMove);
  },
  methods: {
    onPointerMove(e) {
      if (this.isModalOpen || this.parallaxRaf) return;
      this.parallaxRaf = requestAnimationFrame(() => {
        this.px = +((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3);
        this.py = +((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3);
        this.parallaxRaf = null;
      });
    },
    typeEffect() {
      const currentFullTitle = this.titles[this.titleIndex];
      let typeSpeed = 80;

      if (this.isDeleting) {
        this.currentTitle = currentFullTitle.substring(0, this.charIndex - 1);
        this.charIndex--;
        typeSpeed = 40;
      } else {
        this.currentTitle = currentFullTitle.substring(0, this.charIndex + 1);
        this.charIndex++;
      }

      if (!this.isDeleting && this.charIndex === currentFullTitle.length) {
        typeSpeed = 2000;
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.titleIndex = (this.titleIndex + 1) % this.titles.length;
        typeSpeed = 500;
      }

      this.typeTimer = setTimeout(() => this.typeEffect(), typeSpeed);
    },
  },
};
</script>

<style scoped>
.hero {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
  padding-right: 1vw;
  position: relative;
  overflow: hidden;
}

/* ---------- Background + parallax ---------- */
.hero-background {
  position: absolute;
  inset: -30px;
  z-index: 0;
  translate: calc(var(--px, 0) * -18px) calc(var(--py, 0) * -12px);
  transition: translate 0.8s var(--ease-out);
}

.hero-bg-image {
  position: absolute;
  top: 0;
  left: -15%;
  width: 115%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
  z-index: -3;
  scale: 1.15;
  filter: brightness(0.4) saturate(0.8);
  transition:
    scale 2.4s var(--ease-out),
    filter 2s ease;
  animation: colorShiftAndMove 30s infinite alternate ease-in-out;
}

.entered .hero-bg-image {
  scale: 1;
  filter: brightness(1) saturate(1);
}

@keyframes colorShiftAndMove {
  0% { transform: scale(1) translateX(0); }
  33% { transform: scale(1.03) translateX(-1%); }
  66% { transform: scale(1.05) translateX(1%); }
  100% { transform: scale(1.02) translateX(-2%); }
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%);
  z-index: -1;
}

/* Subtle film grain for depth */
.hero-grain {
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0.08;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ---------- Content ---------- */
.hero-inner {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  position: relative;
  z-index: 1;
  translate: calc(var(--px, 0) * 8px) calc(var(--py, 0) * 6px);
  transition: translate 0.8s var(--ease-out);
}

.right-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 600px;
}

/* Staged entrance — each block fades/rises after the intro */
.stage {
  opacity: 0;
  transform: translateY(30px);
  filter: blur(6px);
  transition:
    opacity 1s var(--ease-out),
    transform 1s var(--ease-out),
    filter 1s var(--ease-out);
}
.entered .stage {
  opacity: 1;
  transform: none;
  filter: none;
}
.stage-1 { transition-delay: 0.1s; }
.stage-2 { transition-delay: 0.55s; }
.stage-3 { transition-delay: 0.75s; }


/* Glassmorphism */
.text-card,
.nav-pill {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.text-card {
  position: relative;
  overflow: hidden;
  padding: 2.5rem;
  border-radius: 16px;
  text-align: left;
}

/* Light sweep across the glass card once it lands */
.card-shine {
  position: absolute;
  top: 0;
  left: -60%;
  width: 40%;
  height: 100%;
  pointer-events: none;
  background: linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.18), transparent);
  transform: skewX(-20deg);
}
.entered .card-shine {
  animation: shine 1.6s var(--ease-out) 1.2s;
}
@keyframes shine {
  to { left: 130%; }
}

.hero-eyebrow {
  font-family: "Fira Code", monospace;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  min-height: 1.6rem;
}

/* "Available" pulse */
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  margin-right: 0.7rem;
  flex-shrink: 0;
  box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  70% { box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
  100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
}

.cursor {
  display: inline-block;
  margin-left: 2px;
  font-weight: 800;
  color: #4ade80;
  animation: blink 1s step-end infinite;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.hero-name {
  font-family: "Inter", sans-serif;
  font-size: 2.8rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.1;
  margin-bottom: 1.2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.28em;
}

/* Each word rises out of its own mask */
.name-mask {
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.06em;
}
.name-word {
  display: inline-block;
  transform: translateY(105%);
  transition: transform 1.1s var(--ease-out);
  background: linear-gradient(90deg, #fff 0%, #fff 40%, #bbf7d0 50%, #fff 60%, #fff 100%);
  background-size: 250% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.entered .name-word {
  transform: translateY(0);
  animation: textShimmer 6s ease-in-out 2s infinite;
}
@keyframes textShimmer {
  0%, 60% { background-position: 100% 0; }
  100% { background-position: -50% 0; }
}

.hero-desc {
  font-family: "Inter", sans-serif;
  font-size: 1.1rem;
  color: #e2e8f0;
  line-height: 1.5;
}

/* ---------- Nav pill ---------- */
.nav-pill {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  padding: 1.2rem 2rem;
  border-radius: 9999px;
}

.nav-btn {
  position: relative;
  background: transparent;
  border: none;
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.2rem 0.1rem;
  transition: color 0.2s ease;
}

.nav-btn::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -4px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, #4ade80, #60a5fa);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.45s var(--ease-out);
}

.nav-btn:hover {
  color: #ecfdf5;
}
.nav-btn:hover::after,
.nav-btn:focus-visible::after {
  transform: scaleX(1);
  transform-origin: left;
}

/* ---------- Content hide/show when a modal opens ---------- */
.hero-content-enter-active,
.hero-content-leave-active {
  transition:
    opacity 0.6s var(--ease-out),
    transform 0.6s var(--ease-out);
}
.hero-content-enter-active {
  transition-delay: 0.15s;
}
.hero-content-enter-from,
.hero-content-leave-to {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
}

@media (max-width: 1024px) {
  .hero {
    align-items: center;
    padding-right: 0;
  }
  .hero-inner {
    justify-content: center;
    padding: 0 1.5rem;
  }
  .right-content {
    max-width: 100%;
  }
  .hero-name {
    font-size: 2rem;
  }
  .nav-pill {
    flex-wrap: wrap;
    gap: 1rem;
    border-radius: 16px;
  }
  .hero-bg-image {
    left: 0;
    width: 100%;
    object-position: center 25%;
  }
}

/* Phones: anchor the card to the bottom so the photo's subject stays visible */
@media (max-width: 768px) {
  .hero {
    justify-content: flex-end;
    padding-bottom: max(1.25rem, env(safe-area-inset-bottom));
  }
  .hero-overlay {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 30%, rgba(0, 0, 0, 0.75) 100%);
  }
  .hero-inner {
    padding: 0 1rem;
  }
  .right-content {
    gap: 0.9rem;
  }
  .text-card {
    padding: 1.4rem 1.3rem;
    border-radius: 14px;
  }
  .hero-eyebrow {
    font-size: 0.9rem;
  }
  .hero-name {
    font-size: clamp(1.7rem, 7.5vw, 2.2rem);
    margin-bottom: 0.8rem;
  }
  .hero-desc {
    font-size: 0.95rem;
    line-height: 1.55;
  }
  .nav-pill {
    display: grid;
    /* 3 on top, 2 wider below — no orphaned button */
    grid-template-columns: repeat(6, 1fr);
    gap: 0.35rem;
    padding: 0.5rem;
  }
  .nav-btn {
    grid-column: span 2;
  }
  .nav-btn:nth-child(n + 4) {
    grid-column: span 3;
  }
  .nav-btn {
    font-size: 0.95rem;
    padding: 0.7rem 0.25rem; /* 44px+ touch target */
    border-radius: 10px;
  }
  .nav-btn:active {
    background: rgba(255, 255, 255, 0.12);
  }
  .nav-btn::after {
    display: none;
  }
}

@media (max-width: 360px) {
  .hero-desc {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

/* Short landscape screens (phones turned sideways) */
@media (max-height: 560px) and (orientation: landscape) {
  .hero {
    justify-content: center;
    align-items: center;
    padding: 1rem 0;
  }
  .hero-inner {
    justify-content: center;
  }
  .right-content {
    max-width: 720px;
    gap: 0.75rem;
  }
  .text-card {
    padding: 1.1rem 1.4rem;
  }
  .hero-name {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
  }
  .hero-desc {
    font-size: 0.9rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .nav-pill {
    display: flex;
    padding: 0.6rem 1rem;
    gap: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .stage,
  .name-word {
    opacity: 1;
    transform: none;
    filter: none;
  }
}
</style>
