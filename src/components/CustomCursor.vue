<template>
  <div v-if="enabled" class="cursor-layer" :class="{ visible, hovering, viewing, pressed }" aria-hidden="true">
    <div ref="ring" class="cursor-ring"><span class="cursor-label">View</span></div>
    <div ref="dot" class="cursor-dot"></div>
  </div>
</template>

<script>
// Trailing ring + precise dot. Native cursor stays visible for usability.
const CLICKABLE = "a, button, [role='button'], .clickable, .cert-filter-btn, input, textarea, select, label";
const VIEWABLE = ".gallery-thumb, .gallery-img, .project-image";

export default {
  name: "CustomCursor",
  data() {
    return {
      enabled: false,
      visible: false,
      hovering: false,
      viewing: false,
      pressed: false,
    };
  },
  mounted() {
    this.enabled =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!this.enabled) return;

    this.x = this.y = this.rx = this.ry = -100;
    window.addEventListener("pointermove", this.onMove, { passive: true });
    window.addEventListener("pointerdown", this.onDown);
    window.addEventListener("pointerup", this.onUp);
    document.addEventListener("pointerover", this.onOver);
    document.documentElement.addEventListener("pointerleave", this.onLeave);
    this.raf = requestAnimationFrame(this.loop);
  },
  beforeUnmount() {
    if (!this.enabled) return;
    cancelAnimationFrame(this.raf);
    window.removeEventListener("pointermove", this.onMove);
    window.removeEventListener("pointerdown", this.onDown);
    window.removeEventListener("pointerup", this.onUp);
    document.removeEventListener("pointerover", this.onOver);
    document.documentElement.removeEventListener("pointerleave", this.onLeave);
  },
  methods: {
    onMove(e) {
      this.x = e.clientX;
      this.y = e.clientY;
      if (!this.visible) {
        this.rx = this.x;
        this.ry = this.y;
        this.visible = true;
      }
    },
    onOver(e) {
      const t = e.target instanceof Element ? e.target : null;
      this.viewing = !!t?.closest(VIEWABLE);
      this.hovering = !this.viewing && !!t?.closest(CLICKABLE);
    },
    onLeave() {
      this.visible = false;
    },
    onDown() {
      this.pressed = true;
    },
    onUp() {
      this.pressed = false;
    },
    loop() {
      // Ease the ring toward the pointer for a smooth trailing feel
      this.rx += (this.x - this.rx) * 0.18;
      this.ry += (this.y - this.ry) * 0.18;
      const { dot, ring } = this.$refs;
      if (dot) dot.style.transform = `translate3d(${this.x}px, ${this.y}px, 0)`;
      if (ring) ring.style.transform = `translate3d(${this.rx}px, ${this.ry}px, 0)`;
      this.raf = requestAnimationFrame(this.loop);
    },
  },
};
</script>

<style scoped>
.cursor-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 100000;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.cursor-layer.visible {
  opacity: 1;
}

.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  will-change: transform;
}

.cursor-dot {
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 10px rgba(74, 222, 128, 0.8);
  transition: opacity 0.2s ease;
}

.cursor-ring {
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* The visual circle lives on ::before so it can scale without fighting the JS transform */
.cursor-ring::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.55);
  transition:
    scale 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease,
    border-color 0.3s ease;
}

.cursor-label {
  position: relative;
  font-family: "Inter", sans-serif;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #000;
  opacity: 0;
  scale: 0.5;
  transition: opacity 0.25s ease, scale 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.hovering .cursor-ring::before {
  scale: 1.6;
  background-color: rgba(74, 222, 128, 0.12);
  border-color: rgba(74, 222, 128, 0.6);
}

.viewing .cursor-ring::before {
  scale: 2.2;
  background-color: rgba(255, 255, 255, 0.92);
  border-color: transparent;
}
.viewing .cursor-label {
  opacity: 1;
  scale: 1;
}
.viewing .cursor-dot,
.hovering .cursor-dot {
  opacity: 0;
}

.pressed .cursor-ring::before {
  scale: 0.8;
}
</style>
