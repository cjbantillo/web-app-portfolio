<template>
  <div
    class="glow-card card"
    :class="{ 'is-hovered': isHovered }"
    :style="cardStyle"
    @mousemove="handleMouseMove"
    @mouseenter="isHovered = true"
    @mouseleave="handleMouseLeave"
  >
    <div class="glow-border" aria-hidden="true"></div>
    <div class="glow-effect" aria-hidden="true"></div>
    <div class="card-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "GlowCard",
  props: {
    // Max tilt in degrees; 0 disables tilt
    tilt: { type: Number, default: 4 },
  },
  data() {
    return {
      mouseX: 0,
      mouseY: 0,
      rx: 0,
      ry: 0,
      isHovered: false,
      canTilt: false,
    };
  },
  computed: {
    cardStyle() {
      return {
        "--mx": `${this.mouseX}px`,
        "--my": `${this.mouseY}px`,
        "--rx": `${this.rx}deg`,
        "--ry": `${this.ry}deg`,
      };
    },
  },
  mounted() {
    this.canTilt =
      this.tilt > 0 &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },
  methods: {
    handleMouseMove(e) {
      const rect = this.$el.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
      if (this.canTilt) {
        const px = this.mouseX / rect.width - 0.5;
        const py = this.mouseY / rect.height - 0.5;
        this.ry = +(px * this.tilt * 2).toFixed(2);
        this.rx = +(-py * this.tilt * 2).toFixed(2);
      }
    },
    handleMouseLeave() {
      this.isHovered = false;
      this.rx = 0;
      this.ry = 0;
    },
  },
};
</script>

<style scoped>
.glow-card {
  position: relative;
  overflow: hidden;
  background: var(--bg-card);
  transform: perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease;
  will-change: transform;
}

.glow-card.is-hovered {
  background: var(--bg-card-hover);
  transition:
    transform 0.12s linear,
    background 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}

/* Spotlight fill */
.glow-effect {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  background: radial-gradient(
    600px circle at var(--mx) var(--my),
    var(--glow-color, rgba(255, 255, 255, 0.1)),
    transparent 40%
  );
  transition: opacity 0.3s ease;
}

/* Border that lights up near the pointer */
.glow-border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  background: radial-gradient(
    280px circle at var(--mx) var(--my),
    rgba(74, 222, 128, 0.75),
    rgba(96, 165, 250, 0.35) 40%,
    transparent 70%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  transition: opacity 0.3s ease;
}

.is-hovered .glow-effect,
.is-hovered .glow-border {
  opacity: 1;
}

.card-content {
  position: relative;
  z-index: 1;
  height: 100%;
}
</style>
