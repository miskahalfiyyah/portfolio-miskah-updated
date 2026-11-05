<script setup>
import { nextTick, ref, watch } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({ project: Object })
const emit = defineEmits(['close'])
const dialog = ref(null)

// Open the native <dialog> whenever a project is passed in; lock page scroll while open
watch(
  () => props.project,
  async (p) => {
    await nextTick()
    if (p && !dialog.value.open) {
      dialog.value.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
  },
)

const close = () => dialog.value?.close()
const onClose = () => {
  document.documentElement.style.overflow = ''
  emit('close')
}
// Clicking the dimmed backdrop (the dialog element itself) closes it
const onClick = (e) => e.target === dialog.value && close()
</script>

<template>
  <dialog
    ref="dialog"
    aria-labelledby="case-title"
    class="m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl border border-glass-border bg-bg p-0 text-ink shadow-2xl backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    @close="onClose"
    @click="onClick"
  >
    <article v-if="project?.caseStudy" class="flex flex-col gap-10 p-6 sm:p-10">
      <!-- Header -->
      <header class="flex flex-col gap-4">
        <div class="flex items-start justify-between gap-4">
          <span class="eyebrow">Case study · {{ project.type }}</span>
          <button
            class="glass -mt-1 -mr-1 grid size-9.5 shrink-0 cursor-pointer place-items-center rounded-full hover:text-accent"
            aria-label="Close case study"
            @click="close"
          >
            <Icon name="x" />
          </button>
        </div>
        <h2 id="case-title" class="text-3xl font-extrabold text-balance sm:text-4xl">{{ project.title }}</h2>
        <p class="text-[17px] text-pretty text-muted">{{ project.caseStudy.intro }}</p>
        <dl class="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-4">
          <div v-for="m in project.caseStudy.meta" :key="m.label">
            <dt class="text-xs font-bold tracking-wider text-muted uppercase">{{ m.label }}</dt>
            <dd class="mt-1 text-sm font-semibold">{{ m.value }}</dd>
          </div>
        </dl>
      </header>

      <!-- Scale -->
      <dl class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div v-for="s in project.caseStudy.stats" :key="s.label" class="card flex flex-col-reverse px-4 py-5 text-center">
          <dt class="mt-1 text-xs text-muted">{{ s.label }}</dt>
          <dd class="text-3xl font-extrabold text-accent">{{ s.value }}</dd>
        </div>
      </dl>

      <!-- What the system covers -->
      <section class="flex flex-col gap-4">
        <h3 class="text-xl font-bold">{{ project.caseStudy.modulesTitle || 'What the System Covers' }}</h3>
        <div class="grid gap-3 sm:grid-cols-2">
          <div v-for="m in project.caseStudy.modules" :key="m.name" class="card p-5">
            <p class="font-bold">{{ m.name }}</p>
            <p class="mt-1 text-[14.5px] text-muted">{{ m.text }}</p>
          </div>
        </div>
      </section>

      <!-- Approach -->
      <section class="flex flex-col gap-4">
        <h3 class="text-xl font-bold">{{ project.caseStudy.approachTitle || 'How I Wrote It' }}</h3>
        <ol class="flex flex-col gap-4">
          <li v-for="(a, i) in project.caseStudy.approach" :key="a.title" class="flex gap-4">
            <span class="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-sm font-semibold text-accent">{{ i + 1 }}</span>
            <div>
              <p class="font-semibold">{{ a.title }}</p>
              <p class="mt-0.5 text-[14.5px] text-muted">{{ a.text }}</p>
            </div>
          </li>
        </ol>
      </section>

      <!-- Screens -->
      <section v-if="project.caseStudy.gallery" class="flex flex-col gap-4">
        <h3 class="text-xl font-bold">A Look at the Pages</h3>
        <div class="grid gap-3 sm:grid-cols-2">
          <figure v-for="g in project.caseStudy.gallery" :key="g.src" class="card overflow-hidden" :class="g.wide && 'sm:col-span-2'">
            <img :src="g.src" :alt="g.alt" loading="lazy" class="w-full" :class="g.wide ? 'aspect-[8/5]' : 'aspect-[4/3] object-cover object-top'" />
            <figcaption class="px-4 py-2.5 text-sm font-semibold text-muted">{{ g.caption }}</figcaption>
          </figure>
        </div>
      </section>

      <!-- Writing samples -->
      <section v-if="project.caseStudy.sampleUseCase" class="flex flex-col gap-4">
        <div>
          <h3 class="text-xl font-bold">A Look at the Format</h3>
          <p class="mt-1 text-[14.5px] text-muted">Rewritten with generic data — the structure is the same as in the original.</p>
        </div>

        <div class="card overflow-hidden">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-3.5">
            <p class="font-bold">Use Case: {{ project.caseStudy.sampleUseCase.name }}</p>
            <p class="text-sm text-muted">Actor: <span class="font-semibold text-ink">{{ project.caseStudy.sampleUseCase.actor }}</span></p>
          </div>
          <table class="w-full text-left text-[14px]">
            <thead class="text-xs tracking-wider text-muted uppercase">
              <tr>
                <th class="w-12 py-2.5 pl-5 font-bold">#</th>
                <th class="py-2.5 pr-3 font-bold">User action</th>
                <th class="py-2.5 pr-5 font-bold">System response</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="([action, response], i) in project.caseStudy.sampleUseCase.steps" :key="action" class="border-t border-line align-top">
                <td class="py-2.5 pl-5 font-mono text-accent">{{ i + 1 }}</td>
                <td class="py-2.5 pr-3">{{ action }}</td>
                <td class="py-2.5 pr-5 text-muted">{{ response }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card overflow-x-auto">
          <p class="border-b border-line px-5 py-3.5 font-bold">{{ project.caseStudy.sampleFieldsTitle || 'Field Rules: Company Form' }}</p>
          <table class="w-full min-w-md text-left text-[14px]">
            <thead class="text-xs tracking-wider text-muted uppercase">
              <tr>
                <th class="py-2.5 pl-5 font-bold">Field</th>
                <th class="py-2.5 pr-3 font-bold">Data type</th>
                <th class="py-2.5 pr-5 font-bold">Rule</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="[field, type, rule] in project.caseStudy.sampleFields" :key="field" class="border-t border-line">
                <td class="py-2.5 pl-5">{{ field }}</td>
                <td class="py-2.5 pr-3 font-mono text-[13px] text-muted">{{ type }}</td>
                <td class="py-2.5 pr-5">
                  <span class="rounded-full px-2 py-0.5 text-xs font-semibold" :class="rule === 'Required' ? 'bg-accent-soft text-accent' : 'bg-line text-muted'">{{ rule }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Outcome -->
      <section class="flex flex-col gap-3">
        <h3 class="text-xl font-bold">Outcome</h3>
        <p class="text-pretty">{{ project.caseStudy.outcome }}</p>
        <a
          v-if="project.caseStudy.link"
          :href="project.caseStudy.link.url"
          target="_blank"
          rel="noreferrer"
          class="btn-primary mt-1 self-start px-4 py-2.5 text-sm"
        >
          {{ project.caseStudy.link.label }} <Icon name="arrow-up-right" :size="15" />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
        <p v-if="project.caseStudy.note" class="mt-2 flex gap-2.5 rounded-2xl bg-accent-soft p-4 text-[13.5px] text-muted">
          <Icon name="lock" :size="16" class="mt-0.5 text-accent" />
          {{ project.caseStudy.note }}
        </p>
      </section>
    </article>
  </dialog>
</template>
