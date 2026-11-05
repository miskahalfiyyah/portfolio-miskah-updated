<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Icon from './Icon.vue'

const show = ref(false)
const onScroll = () => (show.value = window.scrollY > 700)

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <a
    href="#home"
    aria-label="Back to top"
    title="Back to top"
    class="fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full glass bg-surface-strong text-accent transition duration-300 hover:-translate-y-1 sm:right-6 sm:bottom-6"
    :class="show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'"
  >
    <Icon name="arrow-up" :size="20" />
  </a>
</template>
