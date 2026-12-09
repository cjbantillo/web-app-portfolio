import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ------------------------------------------------------------
   v-reveal — scroll-triggered entrance animation.
   Uses the Web Animations API so it never fights with CSS
   animations already on the element (e.g. .card fadeUp).
   Elements revealed in the same frame get an automatic stagger.

   Usage:  v-reveal            -> default "up"
           v-reveal="'left'"   -> slide from left
           v-reveal="'zoom'"   -> scale in
   ------------------------------------------------------------ */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const VARIANTS = {
  up: { translate: '0 48px', scale: 0.97 },
  left: { translate: '-48px 0', scale: 1 },
  right: { translate: '48px 0', scale: 1 },
  zoom: { translate: '0 0', scale: 0.88 },
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    let batchIndex = 0
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const el = entry.target
      const anim = el.__revealAnim
      revealObserver.unobserve(el)
      if (!anim) return
      anim.effect.updateTiming({ delay: Math.min(batchIndex, 8) * 90 })
      anim.play()
      batchIndex++
    })
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
)

app.directive('reveal', {
  mounted(el, binding) {
    if (prefersReducedMotion() || typeof el.animate !== 'function') return
    const v = VARIANTS[binding.value] || VARIANTS.up
    const anim = el.animate(
      [
        { opacity: 0, translate: v.translate, scale: String(v.scale), filter: 'blur(8px)' },
        { opacity: 1, translate: '0 0', scale: '1', filter: 'blur(0px)' },
      ],
      { duration: 900, easing: EASE, fill: 'both' }
    )
    anim.pause() // hold on first frame until visible
    // Once done, drop the effect so the element's own styles (hover, filters) take over again
    anim.onfinish = () => anim.cancel()
    el.__revealAnim = anim
    revealObserver.observe(el)
  },
  unmounted(el) {
    revealObserver.unobserve(el)
    el.__revealAnim?.cancel()
    delete el.__revealAnim
  },
})

/* ------------------------------------------------------------
   v-magnetic — element drifts toward the pointer on hover.
   ------------------------------------------------------------ */
app.directive('magnetic', {
  mounted(el, binding) {
    if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const strength = binding.value || 0.3
    el.style.transition = 'translate 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * strength
      const y = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.translate = `${x}px ${y}px`
    }
    const leave = () => (el.style.translate = '0 0')
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.__magnetic = { move, leave }
  },
  unmounted(el) {
    if (!el.__magnetic) return
    el.removeEventListener('pointermove', el.__magnetic.move)
    el.removeEventListener('pointerleave', el.__magnetic.leave)
  },
})

app.mount('#app')
