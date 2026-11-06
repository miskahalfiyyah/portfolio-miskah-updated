<script setup>
import { profile, hero } from '../data/portfolio.js'
import Icon from './Icon.vue'

const contactLinks = [{ label: 'Email', url: `mailto:${profile.email}` }, ...profile.socials]
</script>

<template>
  <section id="home" class="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
    <!-- Subtle grid, fading out from the top -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--c-line)_1px,transparent_1px),linear-gradient(90deg,var(--c-line)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_top,black_10%,transparent_60%)] bg-size-[64px_64px]"
    />

    <div class="container-page relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <!-- Intro -->
      <div v-reveal class="flex flex-col items-start">
        <p class="flex items-center gap-3 text-[13px] font-bold tracking-[0.14em] text-accent uppercase">
          <span aria-hidden="true" class="h-px w-8 bg-accent" />
          {{ profile.role }}
        </p>

        <h1 class="mt-6 font-extrabold">
          <span class="block text-2xl font-medium tracking-normal text-muted sm:text-[28px]">{{ hero.greeting }}{{ ' ' }}</span>
          <span class="mt-2 block text-[44px] leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[68px]">
            {{ profile.name }}<span class="text-accent">.</span>
          </span>
        </h1>

        <p class="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{{ hero.subheadline }}</p>

        <div class="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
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

        <dl class="mt-10 grid w-full gap-5 border-t border-line pt-6 sm:grid-cols-[auto_1fr] sm:gap-12">
          <div>
            <dt class="text-xs font-bold tracking-wider text-muted uppercase">Based In</dt>
            <dd class="mt-1.5 text-[15px] font-semibold">{{ profile.location }}</dd>
          </div>
          <div>
            <dt class="text-xs font-bold tracking-wider text-muted uppercase">Find Me On</dt>
            <dd class="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold">
              <a
                v-for="l in contactLinks"
                :key="l.label"
                :href="l.url"
                :target="l.url.startsWith('mailto:') ? undefined : '_blank'"
                rel="noreferrer"
                class="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {{ l.label }}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <!-- Portrait -->
      <aside v-reveal class="relative mx-auto w-full max-w-[400px] delay-150 lg:mr-0" aria-label="Profile summary">
        <div class="relative flex aspect-5/6 items-end overflow-hidden rounded-[50%_50%_2rem_2rem/41.67%_41.67%_2rem_2rem] bg-portrait">
          <img
            :src="profile.photo"
            :alt="`Portrait of ${profile.name}`"
            width="880"
            height="840"
            class="relative w-full"
          />
        </div>

        <p class="glass-solid absolute top-[18%] right-2 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold lg:-right-5">
          <span class="size-2 rounded-full bg-success motion-safe:animate-[ping-soft_2s_infinite]" />
          {{ profile.availability }}
        </p>
      </aside>
    </div>
  </section>
</template>
