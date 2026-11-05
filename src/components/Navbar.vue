<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { profile } from '../data/portfolio.js'
import { useActiveSection, useTheme } from '../composables.js'
import Icon from './Icon.vue'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
]

const active = useActiveSection(['home', ...links.map((l) => l.id), 'contact'])
const { isDark, toggle } = useTheme()
const open = ref(false)
const scrolled = ref(false)
const progress = ref(0)

const onScroll = () => {
  scrolled.value = window.scrollY > 12
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? window.scrollY / max : 0
}
const onKey = (e) => {
  if (e.key === 'Escape') open.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
    <div
      class="relative mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 rounded-full border px-3 pl-4 transition-all duration-300 sm:px-4 sm:pl-5"
      :class="scrolled || open ? 'glass bg-surface-strong' : 'border-transparent'"
    >
      <a href="#home" class="flex items-center gap-2.5 text-lg font-extrabold" aria-label="Back to top" @click="open = false">
        <span class="grid size-8.5 place-items-center rounded-[10px] bg-accent text-base text-on-accent">M</span>
        {{ profile.shortName }}
      </a>

      <nav
        id="main-nav"
        aria-label="Main"
        class="flex gap-1 rounded-full p-1 max-md:glass max-md:absolute max-md:inset-x-0 max-md:top-18 max-md:flex-col max-md:rounded-3xl max-md:bg-surface-strong max-md:p-2 max-md:transition max-md:duration-200"
        :class="open ? '' : 'max-md:pointer-events-none max-md:invisible max-md:-translate-y-2 max-md:opacity-0'"
      >
        <a
          v-for="l in links"
          :key="l.id"
          :href="`#${l.id}`"
          class="rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors max-md:rounded-xl max-md:px-4 max-md:py-3"
          :class="active === l.id ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-surface hover:text-ink'"
          :aria-current="active === l.id ? 'true' : undefined"
          @click="open = false"
        >
          {{ l.label }}
        </a>
        <a href="#contact" class="btn-primary mt-1 md:hidden" @click="open = false">Let’s talk</a>
      </nav>

      <div class="flex items-center gap-2.5">
        <button
          class="glass grid size-9.5 cursor-pointer place-items-center rounded-full transition-colors hover:text-accent"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggle"
        >
          <Icon :name="isDark ? 'sun' : 'moon'" />
        </button>
        <a href="#contact" class="btn-primary px-4 py-2.5 text-sm max-md:hidden">Let’s talk</a>
        <button
          class="glass grid size-9.5 cursor-pointer place-items-center rounded-full md:hidden"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          :aria-expanded="open"
          aria-controls="main-nav"
          @click="open = !open"
        >
          <span class="relative block h-3 w-4">
            <span class="absolute left-0 h-0.5 w-4 rounded bg-current transition-all" :class="open ? 'top-1.25 rotate-45' : 'top-0'" />
            <span class="absolute left-0 h-0.5 w-4 rounded bg-current transition-all" :class="open ? 'top-1.25 -rotate-45' : 'top-2.5'" />
          </span>
        </button>
      </div>

      <!-- Reading progress -->
      <span
        v-show="scrolled"
        class="absolute bottom-0 left-6 h-px rounded-full bg-accent"
        :style="{ width: `calc((100% - 3rem) * ${progress})` }"
        aria-hidden="true"
      />
    </div>
  </header>
</template>
