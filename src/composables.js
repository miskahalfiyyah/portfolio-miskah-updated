import { onMounted, onUnmounted, ref } from 'vue'

// v-reveal: fades an element in when it scrolls into view.
const observer =
  typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              observer.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12 },
      )
    : null

export const vReveal = {
  mounted(el) {
    el.classList.add('reveal')
    observer ? observer.observe(el) : el.classList.add('is-visible')
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}

// Returns a ref holding the id of the section currently in view.
export function useActiveSection(ids) {
  const active = ref(ids[0])
  let io

  onMounted(() => {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) active.value = e.target.id
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
  })
  onUnmounted(() => io?.disconnect())

  return active
}

export function useTheme() {
  const isDark = ref(document.documentElement.dataset.theme === 'dark')

  const toggle = () => {
    isDark.value = !isDark.value
    const next = isDark.value ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch (e) {}
  }

  return { isDark, toggle }
}
