<script setup>
import { experience, education } from '../data/portfolio.js'
import SectionHeader from './SectionHeader.vue'

// Ubah ke true untuk menampilkan lagi bagian Education & Training
const showEducation = false
</script>

<template>
  <section id="experience" class="py-20 md:py-28">
    <div class="container-page">
      <SectionHeader eyebrow="Experience" title="Where I’ve Worked">
        From designing and building websites to analysing the systems behind an insurance company — most recent first.
      </SectionHeader>

      <ol class="relative flex flex-col gap-6 pl-6 sm:pl-8 before:absolute before:top-2 before:bottom-2 before:left-1.75 before:w-0.5 before:bg-line">
        <li v-for="job in experience" :key="`${job.company}-${job.role}`" v-reveal class="relative">
          <span
            aria-hidden="true"
            class="absolute top-7.5 -left-6 size-4 rounded-full border-3 border-accent sm:-left-8"
            :class="job.current ? 'bg-accent ring-6 ring-accent-soft' : 'bg-bg'"
          />
          <article class="card flex flex-col gap-4 p-5.5 transition duration-300 hover:-translate-y-1 hover:bg-surface-strong sm:p-7">
            <header class="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div>
                <h3 class="text-xl font-bold">{{ job.role }}</h3>
                <p v-if="job.scope" class="mt-1 text-sm text-muted">{{ job.scope }}</p>
                <p class="mt-1 font-semibold text-muted">
                  {{ job.company }}<span v-if="job.location" class="font-medium"> · {{ job.location }}</span>
                </p>
              </div>
              <span class="inline-flex items-center font-mono text-[13px] whitespace-nowrap text-muted">
                <span v-if="job.current" class="mr-2 inline-flex items-center gap-1.5 rounded-full bg-success/12 px-2.5 py-0.5 font-sans text-[11px] font-bold tracking-wider text-success uppercase ring-1 ring-success/25"><span class="size-1.5 rounded-full bg-current" />Current</span>
                {{ job.period }}
              </span>
            </header>
            <p>{{ job.summary }}</p>
            <div v-for="g in job.highlightGroups || [{ title: 'What I did', items: job.highlights }]" :key="g.title">
              <p class="mb-2 text-xs font-bold tracking-wider text-muted uppercase">{{ g.title }}</p>
              <ul class="flex flex-col gap-2 text-muted">
                <li
                  v-for="h in g.items"
                  :key="h"
                  class="relative pl-5.5 before:absolute before:top-2.5 before:left-1 before:size-1.75 before:rotate-45 before:rounded-[2px] before:bg-accent"
                >
                  {{ h }}
                </li>
              </ul>
            </div>
            <div class="flex flex-wrap gap-2" aria-label="Skills used">
              <span v-for="t in job.tags" :key="t" class="tag">{{ t }}</span>
            </div>
          </article>
        </li>
      </ol>

      <template v-if="showEducation">
        <h3 v-reveal class="mt-18 mb-6 text-[22px] font-extrabold">Education & Training</h3>
        <div class="grid gap-5 sm:grid-cols-2">
          <article v-for="e in education" :key="e.school" v-reveal class="card flex flex-col gap-1.5 p-6">
            <span class="font-mono text-[13px] text-muted">{{ e.period }}</span>
            <h4 class="mt-1.5 text-lg font-bold">{{ e.school }}</h4>
            <p class="font-semibold text-muted">{{ e.degree }}</p>
            <p v-if="e.note" class="mt-2 text-[14.5px] text-muted">{{ e.note }}</p>
          </article>
        </div>
      </template>
    </div>
  </section>
</template>
