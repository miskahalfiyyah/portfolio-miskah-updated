<script setup>
import { services } from '../data/portfolio.js'
import SectionHeader from './SectionHeader.vue'
import Icon from './Icon.vue'
</script>

<template>
  <section id="about" class="py-20 md:py-28">
    <div class="container-page">
      <SectionHeader eyebrow="What I Do" title="I Make Systems Make Sense">
        Before anything gets built, someone has to work out what it should do — and write it down so everyone agrees. That’s my job.
      </SectionHeader>

      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="(s, i) in services"
          :key="s.title"
          v-reveal
          class="card group flex flex-col gap-4 p-7 transition duration-300 hover:-translate-y-1 hover:bg-surface-strong"
          :style="{ transitionDelay: `${i * 80}ms` }"
        >
          <span class="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent ring-1 ring-accent/15 transition-colors group-hover:bg-accent group-hover:text-on-accent">
            <Icon :name="s.icon" :size="22" />
          </span>
          <h3 class="text-lg font-bold">{{ s.title }}</h3>
          <p class="text-[15px] text-muted">{{ s.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
