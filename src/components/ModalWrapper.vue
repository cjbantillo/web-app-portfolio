<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="modal-layout">
      <div class="modal-container is-visible">
        <div class="scroll-progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }"></div>
        <div class="modal-content" @scroll="handleScroll">
          <slot></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ModalWrapper",
  props: {
    title: {
      type: String,
      default: ""
    }
  },
  emits: ["close", "scroll"],
  data() {
    return { progress: 0 };
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },
    handleScroll(e) {
      const el = e.target;
      const max = el.scrollHeight - el.clientHeight;
      this.progress = max > 0 ? el.scrollTop / max : 0;
      this.$emit("scroll", el.scrollTop);
    },
    handleKeydown(e) {
      if (e.key === "Escape") {
        this.closeModal();
      }
    }
  },
  mounted() {
    document.addEventListener("keydown", this.handleKeydown);
    document.body.style.overflow = "hidden";
  },
  beforeUnmount() {
    document.removeEventListener("keydown", this.handleKeydown);
    document.body.style.overflow = "";
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  background: rgba(15, 15, 15, 0.7); /* Slightly lighter to show background photo clearly */
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  
  animation: fadeIn 0.3s ease;
}

.modal-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  height: 100vh;
  height: 100dvh;
}

.modal-container {
  /* Sharp frosted glass styling for the Modal */
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 0px; /* Sharp corners */
  width: 100%;
  flex: 1; /* Take up all remaining height in layout */
  position: relative;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.scroll-progress {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 20;
  transform-origin: left center;
  background: linear-gradient(90deg, #4ade80, #60a5fa, #a855f7);
  box-shadow: 0 0 12px rgba(74, 222, 128, 0.6);
  transition: transform 0.15s linear;
  pointer-events: none;
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: scale(1.05);
}

.modal-content {
  overflow-y: auto;
  padding: 10rem 3rem 4rem; /* Increased top padding to give the dynamic top-left heading breathing space */
  flex: 1;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  
  /* Completely hide scrollbar */
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

/* Hide scrollbar for Chrome, Safari and Opera */
.modal-content::-webkit-scrollbar {
  display: none;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to { 
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 1100px) and (min-width: 769px) {
  .modal-content {
    padding: 8rem 2rem 3rem;
  }
}

@media (max-width: 768px) {
  .modal-overlay {
    padding: 0;
  }
  .modal-container {
    max-height: 100dvh;
    border-radius: 0;
  }
  .modal-content {
    /* Adjusted top padding for the new slim horizontal header */
    padding: calc(6.5rem + env(safe-area-inset-top)) 1.25rem calc(2rem + env(safe-area-inset-bottom));
  }
}

@media (max-width: 400px) {
  .modal-content {
    padding-left: 0.9rem;
    padding-right: 0.9rem;
  }
}
</style>
