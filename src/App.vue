<template>
  <div class="app">
    <IntroLoader v-if="showIntro" @done="showIntro = false" />
    <CustomCursor />

    <div class="ambient-orbs" aria-hidden="true">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>

    <!-- Global Header acts as Home/Close + Nav -->
    <header class="global-header" :class="{ 'fade-out': modalScrollTop > 50 }" v-show="activeModal !== 'contact'">
      <div class="header-top" v-if="activeModal">
        <Transition name="title-swap" mode="out-in">
          <a href="#" class="global-logo" :key="activeModal" @click.prevent="closeModal" title="Back to home">
            <span
              v-for="(ch, i) in activeModal.charAt(0).toUpperCase() + activeModal.slice(1)"
              :key="i"
              class="logo-char"
              :style="{ animationDelay: `${0.25 + i * 0.035}s` }"
            >{{ ch }}</span>
          </a>
        </Transition>
        <button class="hamburger-btn" @click="isMenuOpen = !isMenuOpen" aria-label="Toggle Menu" :aria-expanded="isMenuOpen">
          <i class="fas" :class="isMenuOpen ? 'fa-times' : 'fa-bars'"></i>
        </button>
      </div>

      <!-- Global Modal Navigation -->
      <nav class="global-nav" :class="{ 'menu-open': isMenuOpen }" v-show="activeModal">
        <button class="nav-item" @click="navTo(null)">Home</button>
        <button class="nav-item" v-if="activeModal !== 'about'" @click="navTo('about')">About</button>
        <button class="nav-item" v-if="activeModal !== 'resume'" @click="navTo('resume')">Resume</button>
        <button class="nav-item" v-if="activeModal !== 'projects'" @click="navTo('projects')">Projects</button>
        <button class="nav-item" v-if="activeModal !== 'expertise'" @click="navTo('expertise')">Expertise</button>
        <button class="nav-item" v-if="activeModal !== 'contact'" @click="navTo('contact')">Contacts</button>
      </nav>
    </header>

    <!-- Main Full-Screen Hero View -->
    <Hero :isModalOpen="activeModal !== null" :ready="!showIntro" @open-modal="activeModal = $event" />



    <!-- Section Modals -->
    <Transition name="reveal">
      <ModalWrapper v-if="activeModal === 'about'" title="About" @close="activeModal = null" @scroll="modalScrollTop = $event">
        <About @open-modal="activeModal = $event" />
      </ModalWrapper>
    </Transition>

    <Transition name="reveal">
      <ModalWrapper v-if="activeModal === 'resume'" title="Resume" @close="activeModal = null" @scroll="modalScrollTop = $event">
        <Resume @open-image-modal="openImageModal" @open-modal="activeModal = $event" />
      </ModalWrapper>
    </Transition>

    <Transition name="reveal">
      <ModalWrapper v-if="activeModal === 'projects'" title="Projects" @close="activeModal = null" @scroll="modalScrollTop = $event">
        <Projects @open-image-modal="openImageModal" @open-modal="activeModal = $event" />
      </ModalWrapper>
    </Transition>

    <Transition name="reveal">
      <ModalWrapper v-if="activeModal === 'expertise'" @close="activeModal = null" @scroll="modalScrollTop = $event">
        <Expertise @open-cert-modal="openCertModal" @open-modal="activeModal = $event" />
      </ModalWrapper>
    </Transition>

    <Transition name="reveal">
      <ModalWrapper v-if="activeModal === 'contact'"  @close="activeModal = null" @scroll="modalScrollTop = $event">
        <Contact @open-modal="activeModal = $event" />
      </ModalWrapper>
    </Transition>

    <!-- Global Image/Cert Modals (Stacked on top) -->
    <ImageModal
      :show="imageModal.show"
      :src="imageModal.src"
      :alt="imageModal.alt"
      @close="closeImageModal"
    />
    <CertificateModal
      :show="certModal.show"
      :src="certModal.src"
      :title="certModal.title"
      :type="certModal.type"
      @close="closeCertModal"
    />
  </div>
</template>

<script>
import Hero from "./components/Hero.vue";
import About from "./components/About.vue";
import Resume from "./components/Resume.vue";
import Projects from "./components/Projects.vue";
import Expertise from "./components/Expertise.vue";
import Contact from "./components/Contact.vue";
import ImageModal from "./components/ImageModal.vue";
import CertificateModal from "./components/CertificateModal.vue";
import ModalWrapper from "./components/ModalWrapper.vue";
import CustomCursor from "./components/CustomCursor.vue";
import IntroLoader from "./components/IntroLoader.vue";
// Navbar, Footer, and MiniGame are removed from this layout

export default {
  name: "App",
  components: {
    Hero,
    About,
    Resume,
    Projects,
    Expertise,
    Contact,
    ImageModal,
    CertificateModal,
    ModalWrapper,
    CustomCursor,
    IntroLoader,
  },

  data() {
    return {
      activeModal: null,
      showIntro: !sessionStorage.getItem("introSeen"),
      modalScrollTop: 0,
      isMenuOpen: false,
      imageModal: { show: false, src: "", alt: "" },
      certModal: {
        show: false,
        src: "",
        title: "",
        issuer: "",
        date: "",
        description: "",
      },
    };
  },
  watch: {
    activeModal() {
      this.modalScrollTop = 0; // Reset scroll tracking when modal changes
    }
  },

  mounted() {
    // Remember where the user clicked so modals can expand from that point
    window.addEventListener("pointerdown", this.setRevealOrigin, true);
    window.addEventListener("keydown", this.resetRevealOrigin, true);
  },
  beforeUnmount() {
    window.removeEventListener("pointerdown", this.setRevealOrigin, true);
    window.removeEventListener("keydown", this.resetRevealOrigin, true);
  },

  methods: {
    setRevealOrigin(e) {
      const root = document.documentElement.style;
      root.setProperty("--reveal-x", `${e.clientX}px`);
      root.setProperty("--reveal-y", `${e.clientY}px`);
    },
    resetRevealOrigin(e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const root = document.documentElement.style;
      root.setProperty("--reveal-x", "50%");
      root.setProperty("--reveal-y", "50%");
    },
    navTo(modal) {
      this.activeModal = modal;
      this.isMenuOpen = false;
    },
    closeModal() {
      this.activeModal = null;
      this.isMenuOpen = false;
    },
    openImageModal(src, alt) {
      this.imageModal = { show: true, src, alt };
    },
    closeImageModal() {
      this.imageModal = { show: false, src: "", alt: "" };
    },
    openCertModal(cert) {
      if (!cert || !cert.file) return;
      const ext = cert.file.split(".").pop()?.toLowerCase();
      const type = ext === "pdf" ? "pdf" : "image";
      this.certModal = {
        show: true,
        src: cert.file,
        title: cert.title,
        type,
      };
    },
    closeCertModal() {
      this.certModal = { show: false, src: "", title: "", type: "image" };
    },
  },
};
</script>

<!-- ══════════════════════════════════════════════════════════
     SCOPED STYLES
     ══════════════════════════════════════════════════════════ -->
<style scoped>
/* Global App Styles */
.app {
  min-height: 100vh;
  position: relative;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
  background: var(--bg-primary);
  color: var(--text-primary);
}

/* Ambient Orbs */
.ambient-orbs {
  position: fixed;
  inset: 0;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.4;
  animation: floatOrb 20s infinite alternate ease-in-out;
}

.orb-1 {
  width: 40vw;
  height: 40vw;
  background: rgba(34, 197, 94, 0.15); /* Green accent */
  top: -10vw;
  left: -10vw;
}

.orb-2 {
  width: 35vw;
  height: 35vw;
  background: rgba(59, 130, 246, 0.15); /* Blue accent */
  bottom: -10vw;
  right: -5vw;
  animation-delay: -5s;
  animation-duration: 25s;
}

.orb-3 {
  width: 30vw;
  height: 30vw;
  background: rgba(168, 85, 247, 0.12); /* Purple accent */
  top: 40vh;
  left: 50vw;
  animation-delay: -10s;
  animation-duration: 30s;
}



@keyframes floatOrb {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(3vw, -5vh) scale(1.1);
  }
  66% {
    transform: translate(-2vw, 4vh) scale(0.9);
  }
  100% {
    transform: translate(1vw, -2vh) scale(1.05);
  }
}

/* Global Header */
.global-header {
  position: fixed;
  top: 2.5rem;
  left: 3rem;
  right: 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10000;
  transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.global-header.fade-out {
  opacity: 0;
  transform: translateY(-15px);
  pointer-events: none;
}

/* Global Logo */
.global-logo {
  font-family: "Fira Code", "Inter", monospace, sans-serif;
  font-weight: 800;
  font-size: 4rem;
  color: #FFFFFF;
  text-decoration: none;
  letter-spacing: -1px;
  line-height: 1;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), color 0.35s;
}

.global-logo:hover {
  transform: scale(1.05);
}

.logo-bracket {
  color: #fff;
  transition: all 0.3s ease;
}

.logo-cursor {
  color: #4ade80; /* Hacker terminal green */
  animation: terminalBlink 1s step-start infinite;
  transition: all 0.3s ease;
}

@keyframes terminalBlink {
  50% { opacity: 0; }
}

.global-logo:hover .logo-bracket {
  color: #4ade80;
  text-shadow: 0 0 15px rgba(74, 222, 128, 0.6);
}

.global-logo:hover .logo-cursor {
  text-shadow: 0 0 15px rgba(74, 222, 128, 0.6);
}

/* Global Navigation in Modals */
.global-nav {
  display: flex;
  gap: 2.5rem;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 0.8rem 2rem;
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

.global-nav .nav-item {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.8);
  font-family: "Inter", sans-serif;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.2rem 0.5rem;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), color 0.3s ease;
  transform-origin: center;
}

.global-nav .nav-item {
  position: relative;
}

.global-nav .nav-item::after {
  content: "";
  position: absolute;
  left: 0.5rem;
  right: 0.5rem;
  bottom: -2px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, #4ade80, #60a5fa);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.global-nav .nav-item:hover {
  color: #fff;
  transform: translateY(-2px);
}

.global-nav .nav-item:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

/* Modal title: letters rise in one by one */
.logo-char {
  display: inline-block;
  white-space: pre;
  opacity: 0;
  transform: translateY(0.6em) rotate(6deg);
  animation: charRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes charRise {
  to {
    opacity: 1;
    transform: translateY(0) rotate(0);
  }
}

.title-swap-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.title-swap-leave-to {
  opacity: 0;
  transform: translateY(-0.3em);
}

@media (prefers-reduced-motion: reduce) {
  .logo-char {
    animation: none;
    opacity: 1;
    transform: none;
  }
}

/* Image Modal */
.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 2rem;
}

.modal-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
}

.modal-content img {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.modal-close {
  position: absolute;
  top: -3rem;
  right: 0;
  background: none;
  border: none;
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: transform 0.2s;
}

.modal-close:hover {
  transform: scale(1.2);
}

/* Certificate Modal */
.cert-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10001;
  padding: 2rem;
}

.cert-modal-content {
  position: relative;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  width: min(980px, 95vw);
  max-height: 90vh;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
}

.cert-modal-title {
  margin: 0;
  font-size: 1rem;
  color: var(--text-primary);
}

.cert-viewer {
  width: 100%;
  flex: 1;
  min-height: 50vh;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg-secondary);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cert-viewer iframe {
  width: 100%;
  height: 70vh;
  border: none;
}

.cert-viewer img {
  width: 100%;
  height: auto;
  max-height: 70vh;
  object-fit: contain;
}

.cert-download {
  align-self: flex-end;
  font-size: 0.8rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.25s;
}

.cert-download:hover {
  color: var(--text-primary);
}

/* Header Top Layout */
.header-top {
  display: flex;
  align-items: center;
}

.hamburger-btn {
  display: none;
  background: transparent;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
}

/* Responsive Overrides */
/* Tablet: shrink the oversized title so it never collides with the nav */
@media (max-width: 1100px) and (min-width: 769px) {
  .global-header {
    top: 1.75rem;
    left: 2rem;
    right: 2rem;
  }
  .global-logo {
    font-size: 2.75rem;
  }
  .global-nav {
    gap: 1.25rem;
    padding: 0.7rem 1.4rem;
  }
}

@media (max-width: 768px) {
  .orb {
    filter: blur(70px);
  }
  .global-nav .nav-item::after {
    display: none;
  }
  .global-nav .nav-item:hover {
    transform: none;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 12px;
  }
  .global-header {
    top: max(1rem, env(safe-area-inset-top));
    left: 1rem;
    right: 1rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  .header-top {
    justify-content: space-between;
    width: 100%;
    padding: 0.4rem 1.2rem;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 100px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .global-logo {
    font-size: 1.8rem;
  }

  .hamburger-btn {
    display: block;
  }

  .global-nav {
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    background: rgba(18, 18, 18, 0.88);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 1rem;
    margin-top: 0.8rem;
    width: 100%;
  }

  .global-nav.menu-open {
    display: flex;
    animation: slideDown 0.3s ease forwards;
  }

  .global-nav .nav-item {
    font-size: 1rem;
    padding: 0.8rem;
    white-space: normal;
    width: 100%;
    text-align: center;
  }
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
