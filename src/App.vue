<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Services from './components/Services.vue'
import Experience from './components/Experience.vue'
import Projects from './components/Projects.vue'
import Skills from './components/Skills.vue'
import Contact from './components/Contact.vue'
import BackToTop from './components/BackToTop.vue'
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
  >
    Skip to content
  </a>
  <Navbar />
  <main id="main">
    <Hero />
    <Services />
    <Experience />
    <Projects />
    <Skills />
    <Contact />
  </main>
  <BackToTop />
</template>
