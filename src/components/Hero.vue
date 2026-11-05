<script setup>
import { profile, hero, stats, experience } from '../data/portfolio.js'
import Icon from './Icon.vue'
</script>

<template>
  <section id="home" class="relative flex min-h-[min(100svh,960px)] flex-col overflow-hidden pt-32 pb-10 lg:pt-36">
    <!-- Subtle grid, fading out from the top -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--c-line)_1px,transparent_1px),linear-gradient(90deg,var(--c-line)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_top,black_10%,transparent_60%)] bg-size-[64px_64px]"
    />

    <div class="container-page relative grid flex-1 items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <!-- Intro -->
      <div v-reveal class="flex flex-col items-start gap-6">
        <span class="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-muted">
          <span class="size-2 rounded-full bg-success motion-safe:animate-[ping-soft_2s_infinite]" />
          {{ profile.availability }}
        </span>

        <h1 class="text-[40px] leading-[1.06] font-extrabold text-balance sm:text-5xl lg:text-[60px]">{{ hero.headline }}</h1>

        <p class="max-w-xl text-lg text-pretty text-muted">{{ hero.subheadline }}</p>

        <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a :href="hero.primaryCta.href" class="btn-primary group px-6 py-3.5">
            {{ hero.primaryCta.label }}
            <Icon name="arrow-down" :size="17" class="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a :href="hero.secondaryCta.href" target="_blank" rel="noreferrer" class="btn-ghost group px-6 py-3.5">
            <Icon name="file" :size="17" />
            {{ hero.secondaryCta.label }}
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <ul class="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
          <li class="flex items-center gap-1.5"><Icon name="map-pin" :size="15" /> {{ profile.location }}</li>
          <li class="flex items-center gap-1.5"><Icon name="briefcase" :size="15" /> {{ experience[0].role }} at {{ profile.currentCompany }}</li>
        </ul>
      </div>

      <!-- Profile card -->
      <aside v-reveal class="card relative flex flex-col gap-6 p-7 delay-150 sm:p-8" aria-label="Profile summary">
        <div class="flex items-center gap-4">
          <img
            :src="profile.photo"
            :alt="`Photo of ${profile.name}`"
            width="72"
            height="72"
            class="size-18 rounded-2xl bg-accent-soft object-cover ring-1 ring-glass-border"
          />
          <div class="min-w-0">
            <p class="text-lg leading-tight font-extrabold">{{ profile.name }}</p>
            <p class="mt-1 text-[13.5px] leading-snug text-muted">{{ profile.role }}</p>
          </div>
        </div>

        <dl class="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface">
          <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse justify-end px-3 py-4 text-center">
            <dt class="mt-0.5 text-xs leading-snug text-muted">{{ s.label }}</dt>
            <dd class="text-2xl font-extrabold text-accent">{{ s.value }}</dd>
          </div>
        </dl>

        <div class="flex flex-col gap-3">
          <a :href="`mailto:${profile.email}`" class="btn-primary w-full">
            <Icon name="mail" :size="17" /> Email me
          </a>
          <div class="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
            <a
              v-for="s in profile.socials"
              :key="s.label"
              :href="s.url"
              target="_blank"
              rel="noreferrer"
              class="font-semibold text-muted transition-colors hover:text-accent"
            >
              {{ s.label }}
            </a>
          </div>
        </div>
      </aside>
    </div>

    <a
      href="#about"
      class="relative mx-auto mt-12 hidden flex-col items-center gap-2 text-xs font-semibold tracking-wide text-muted uppercase transition-colors hover:text-accent lg:flex"
    >
      {{ hero.scrollHint }}
      <span class="grid h-9 w-6 justify-center rounded-full border-2 border-current pt-1.5">
        <span class="h-2 w-1 rounded-full bg-current motion-safe:animate-bounce" />
      </span>
    </a>
  </section>
</template>
