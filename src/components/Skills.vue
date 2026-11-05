<script setup>
import { skills } from '../data/portfolio.js'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="skills" class="py-20 md:py-28">
    <div class="container-page">
      <SectionHeader eyebrow="Skills" title="My Toolkit">
        The methods and tools I use to analyse, document and validate systems.
      </SectionHeader>
      <div class="grid gap-5 md:grid-cols-6">
        <article v-for="(s, i) in skills" :key="s.group" v-reveal class="card p-7" :class="i < 3 ? 'md:col-span-2' : 'md:col-span-3'">
          <h3 class="mb-4.5 text-[15px] font-bold tracking-wider uppercase">{{ s.group }}</h3>
          <ul class="flex flex-wrap gap-2">
            <li v-for="i in s.items" :key="i" class="rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent">
              {{ i }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
