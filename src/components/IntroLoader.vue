<template>
  <div class="intro" :class="{ leaving }" @click="finish" role="presentation">
    <div class="intro-inner">
      <p class="intro-eyebrow">Portfolio · {{ year }}</p>
      <h1 class="intro-name" aria-label="Christian James Bantillo">
        <span class="intro-line" v-for="(word, w) in words" :key="w">
          <span
            class="intro-word"
            :style="{ animationDelay: `${0.15 + w * 0.12}s` }"
          >{{ word }}</span>
        </span>
      </h1>
      <div class="intro-progress">
        <div class="intro-bar" :style="{ transform: `scaleX(${count / 100})` }"></div>
      </div>
      <p class="intro-count">{{ String(count).padStart(3, "0") }}</p>
    </div>
    <span class="intro-skip">Click to skip</span>
  </div>
</template>

<script>
export default {
  name: "IntroLoader",
  emits: ["done"],
  data() {
    return {
      words: ["Christian", "James", "Bantillo"],
      count: 0,
      leaving: false,
      year: new Date().getFullYear(),
    };
  },
  mounted() {
    sessionStorage.setItem("introSeen", "1");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.$emit("done");
      return;
    }
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const DURATION = 1500;
    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      // easeOutCubic so the counter slows near 100
      this.count = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      if (t < 1) this.raf = requestAnimationFrame(tick);
      else this.timer = setTimeout(this.finish, 250);
    };
    this.raf = requestAnimationFrame(tick);
  },
  beforeUnmount() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.timer);
    clearTimeout(this.leaveTimer);
    document.body.style.overflow = "";
  },
  methods: {
    finish() {
      if (this.leaving) return;
      cancelAnimationFrame(this.raf);
      clearTimeout(this.timer);
      this.count = 100;
      this.leaving = true;
      this.leaveTimer = setTimeout(() => this.$emit("done"), 900);
    },
  },
};
</script>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 200000;
  background: #050505;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  clip-path: inset(0 0 0 0);
  transition: clip-path 0.9s cubic-bezier(0.77, 0, 0.18, 1);
}

.intro.leaving {
  clip-path: inset(0 0 100% 0);
}

.intro-inner {
  width: min(900px, 88vw);
  transition: transform 0.9s cubic-bezier(0.77, 0, 0.18, 1), opacity 0.6s ease;
}

.intro.leaving .intro-inner {
  transform: translateY(-80px);
  opacity: 0;
}

.intro-eyebrow {
  font-family: "Fira Code", monospace;
  font-size: 0.8rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #4ade80;
  margin-bottom: 1.2rem;
  opacity: 0;
  animation: introFade 0.8s ease 0.1s forwards;
}

.intro-name {
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: clamp(2.6rem, 9vw, 7rem);
  line-height: 0.95;
  letter-spacing: -0.04em;
  color: #fff;
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.25em;
}

.intro-line {
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.08em;
}

.intro-word {
  display: inline-block;
  transform: translateY(110%);
  animation: introRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.intro-progress {
  margin-top: 2.5rem;
  height: 2px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.intro-bar {
  height: 100%;
  transform-origin: left;
  background: linear-gradient(90deg, #4ade80, #60a5fa, #a855f7);
}

.intro-count {
  margin-top: 0.8rem;
  font-family: "Fira Code", monospace;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.intro-skip {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  translate: -50% 0;
  font-family: "Inter", sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.3);
}

@keyframes introRise {
  to {
    transform: translateY(0);
  }
}

@keyframes introFade {
  to {
    opacity: 1;
  }
}
</style>
