<script setup>
defineProps({ eyebrow: String, title: String })
</script>

<template>
  <div v-reveal class="mb-12 flex max-w-2xl flex-col items-start gap-4 md:mb-14">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2 class="text-3xl font-extrabold text-balance sm:text-4xl lg:text-[44px] lg:leading-[1.1]">{{ title }}</h2>
    <p v-if="$slots.default" class="text-[17px] text-pretty text-muted"><slot /></p>
  </div>
</template>
