<script setup>
import { computed, ref } from 'vue'
import { projects as allProjects, projectFilters } from '../data/portfolio.js'
import SectionHeader from './SectionHeader.vue'
import CaseStudy from './CaseStudy.vue'
import Icon from './Icon.vue'

const projects = allProjects.filter((p) => !p.hidden)
const filter = ref('all')
const visible = computed(() =>
  filter.value === 'all' ? projects : projects.filter((p) => p.category === filter.value),
)
const selected = ref(null) // project whose case study is open
const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length)
</script>

<template>
  <section id="projects" class="py-20 md:py-28">
    <div class="container-page">
      <SectionHeader eyebrow="Projects" title="Selected Work">
        Specs I’ve written, plus the designs and websites that taught me how software really gets built.
      </SectionHeader>

      <div v-reveal class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        <button
          v-for="f in projectFilters"
          :key="f.id"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
          :class="filter === f.id ? 'border-accent bg-accent text-on-accent' : 'border-glass-border bg-surface text-muted backdrop-blur-xl hover:text-accent'"
          :aria-pressed="filter === f.id"
          @click="filter = f.id"
        >
          {{ f.label }}
          <span class="rounded-full px-1.5 text-xs" :class="filter === f.id ? 'bg-on-accent/15' : 'bg-accent-soft'">{{ count(f.id) }}</span>
        </button>
      </div>

      <p class="sr-only" aria-live="polite">Showing {{ visible.length }} projects</p>

      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="p in visible"
          :key="p.title"
          v-reveal
          class="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:bg-surface-strong"
          :class="p.featured && filter === 'all' && 'md:col-span-2 md:flex-row'"
        >
          <component
            :is="p.caseStudy ? 'button' : 'a'"
            :href="p.caseStudy ? undefined : p.links[0]?.url"
            :target="p.caseStudy ? undefined : '_blank'"
            rel="noreferrer"
            tabindex="-1"
            aria-hidden="true"
            class="m-2 mb-0 block aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-accent-soft"
            @click="p.caseStudy && (selected = p)"
            :class="p.featured && filter === 'all' && 'md:mb-2 md:mr-0 md:aspect-auto md:min-h-85 md:flex-[1.3]'"
          >
            <img
              v-if="p.image"
              :src="p.image"
              :alt="`Screenshot of ${p.title}`"
              loading="lazy"
              class="size-full object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <!-- No screenshot (e.g. a document): draw a paper cover listing what's inside -->
            <div
              v-else
              class="grid size-full place-items-center p-6"
            >
              <div class="glass flex w-full max-w-64 rotate-[-3deg] flex-col gap-3 rounded-xl bg-surface-strong p-5 transition duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
                <span class="flex items-center gap-2 text-accent">
                  <Icon name="file" :size="18" />
                  <span class="font-mono text-[11px] font-semibold tracking-wider uppercase">{{ p.type.split(' · ')[0] }}</span>
                </span>
                <span class="h-1.5 w-3/4 rounded-full bg-ink/15" />
                <ol v-if="p.contents" class="flex flex-col gap-1.5 border-t border-line pt-3 text-[11.5px] text-muted">
                  <li v-for="(c, i) in p.contents" :key="c" class="flex gap-2">
                    <span class="font-mono text-accent">{{ String(i + 1).padStart(2, '0') }}</span>{{ c }}
                  </li>
                </ol>
              </div>
            </div>
          </component>
          <div class="flex flex-1 flex-col gap-3 p-6" :class="p.featured && filter === 'all' && 'md:justify-center md:p-9'">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-[12.5px] text-muted">{{ p.type }}</span>
              <span v-if="p.featured" class="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-bold tracking-wider text-accent uppercase">Featured</span>
            </div>
            <h3 class="text-[22px] font-bold" :class="p.featured && filter === 'all' && 'md:text-[28px]'">{{ p.title }}</h3>
            <p class="text-[15px] text-muted">{{ p.description }}</p>
            <p v-if="p.contents && p.image" class="text-[13.5px] text-muted">
              <span class="font-semibold text-ink">Covers:</span> {{ p.contents.join(' · ') }}
            </p>
            <div class="flex flex-wrap gap-2">
              <span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span>
            </div>
            <div class="mt-auto flex flex-wrap gap-4 pt-3">
              <button
                v-if="p.caseStudy"
                class="btn-primary px-4 py-2.5 text-sm"
                @click="selected = p"
              >
                Read the case study <Icon name="arrow-up-right" :size="15" />
              </button>
              <a
                v-for="l in p.links"
                :key="l.url"
                :href="l.url"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1 border-b border-transparent text-[14.5px] font-semibold text-accent hover:border-current"
              >
                {{ l.label }}
                <Icon name="arrow-up-right" :size="15" />
                <span class="sr-only">— {{ p.title }} (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <CaseStudy :project="selected" @close="selected = null" />
  </section>
</template>
