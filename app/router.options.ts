import type { RouterConfig } from '@nuxt/schema'
import { getHeaderBottomOffset } from '~/composables/useScrollTo'

const getScrollBehavior = (): ScrollBehavior =>
  import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth'

const waitForElement = (selector: string, maxFrames = 90): Promise<HTMLElement | null> =>
  new Promise((resolve) => {
    let frames = 0
    const check = () => {
      const el = document.querySelector<HTMLElement>(selector)
      if (el) {
        // Tunggu satu frame tambahan agar layout dan tinggi header stabil
        requestAnimationFrame(() => resolve(el))
        return
      }
      if (++frames >= maxFrames) {
        resolve(null)
        return
      }
      requestAnimationFrame(check)
    }
    requestAnimationFrame(check)
  })

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      if (!import.meta.client) {
        return { el: to.hash }
      }
      return waitForElement(to.hash).then((el) => {
        if (!el) return false
        const offset = getHeaderBottomOffset()
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset)
        return {
          top,
          left: 0,
          behavior: getScrollBehavior(),
        }
      })
    }

    return { top: 0, left: 0, behavior: getScrollBehavior() }
  },
}
