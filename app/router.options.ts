import type { RouterConfig } from '@nuxt/schema'
import { getHeaderBottomOffset } from '~/composables/useScrollTo'

const getScrollBehavior = (): ScrollBehavior =>
  import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth'

const waitForElement = (selector: string, maxFrames = 90): Promise<HTMLElement | null> =>
  new Promise((resolve) => {
    let frames = 0
    let lastTop: number | null = null
    let stableFrames = 0
    const check = () => {
      const el = document.querySelector<HTMLElement>(selector)
      if (el) {
        const currentTop = Math.round(el.getBoundingClientRect().top + window.scrollY)
        if (lastTop === currentTop) {
          stableFrames += 1
          if (stableFrames >= 3) {
            resolve(el)
            return
          }
        } else {
          lastTop = currentTop
          stableFrames = 0
        }
      }
      if (++frames >= maxFrames) {
        resolve(document.querySelector<HTMLElement>(selector))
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

    // Perubahan query pada halaman yang sama (cari/filter/paginasi) tidak boleh menggulir ke atas
    if (to.path === from.path && from.matched.length > 0) {
      return false
    }

    return { top: 0, left: 0, behavior: getScrollBehavior() }
  },
}
