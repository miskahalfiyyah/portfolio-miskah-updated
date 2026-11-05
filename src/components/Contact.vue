<script setup>
import { ref } from 'vue'
import { profile } from '../data/portfolio.js'
import Icon from './Icon.vue'

const copied = ref(false)
const year = new Date().getFullYear()

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch (e) {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section id="contact" class="py-20 md:py-28">
    <div class="container-page">
      <div
        v-reveal
        class="card relative flex flex-col items-center gap-4 overflow-hidden px-5 py-14 text-center sm:px-8 sm:py-18"
      >
        <span class="eyebrow relative">Contact</span>
        <h2 class="relative text-4xl font-extrabold text-balance sm:text-5xl">Let’s Connect</h2>
        <p class="relative max-w-lg text-[17px] text-pretty text-muted">
          Have a role in mind? Send me the details and I’ll get back to you soon.
        </p>

        <div class="relative mt-3 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a :href="`mailto:${profile.email}`" class="btn-primary px-6 py-4 text-base">
            <Icon name="mail" /> Email me
          </a>
          <button class="btn-ghost px-6 py-4 text-base" @click="copyEmail">
            <Icon :name="copied ? 'check' : 'copy'" :class="copied && 'text-success'" />
            {{ copied ? 'Email copied!' : 'Copy email address' }}
          </button>
        </div>
        <p class="relative font-mono text-sm text-muted">{{ profile.email }}</p>
        <p class="sr-only" aria-live="polite">{{ copied ? 'Email address copied to clipboard' : '' }}</p>

        <div class="relative mt-6 flex flex-col items-center gap-3 border-t border-line pt-6">
          <p class="text-sm font-semibold text-muted">Or find me on</p>
          <ul class="flex flex-wrap justify-center gap-2">
            <li v-for="s in profile.socials" :key="s.label">
              <a
                :href="s.url"
                target="_blank"
                rel="noreferrer"
                class="glass inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold shadow-none transition-colors hover:text-accent"
              >
                {{ s.label }} <Icon name="arrow-up-right" :size="14" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <footer class="container-page mt-16 flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
      <span>© {{ year }} {{ profile.name }}. Designed & built by me.</span>
      <a :href="profile.cv" target="_blank" rel="noreferrer" class="inline-flex items-center gap-1 font-semibold hover:text-accent">
        View CV <Icon name="arrow-up-right" :size="14" />
      </a>
    </footer>
  </section>
</template>
