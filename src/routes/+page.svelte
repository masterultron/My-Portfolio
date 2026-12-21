<script lang="ts">
  import AIAssistant from '$lib/components/AIAssistant.svelte';
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Skills from '$lib/components/Skills.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Terminal from '$lib/components/Terminal.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>Abdurrahaman Jamiu — Aspiring ML/AI &amp; Software Engineer | MSc Data Science &amp; AI</title>
  <meta name="description" content="Aspiring ML/AI Engineer and Software Engineer (React, Next.js, TypeScript, Python). MSc Data Science & AI @ Middlesex University Dubai, Student Voice Leader, seeking ML & Applied AI internships in the UAE." />
  <meta property="og:title" content="Abdurrahaman Jamiu — Aspiring ML/AI &amp; Software Engineer | MSc Data Science &amp; AI" />
  <meta property="og:description" content="Portfolio of Abdurrahaman Jamiu — Aspiring ML/AI Engineer, MSc Data Science & AI @ MDX Dubai, and Software Engineer building web products and AI-enabled tools." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
</svelte:head>

<div class="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg">
    Skip to main content
  </a>

  <Navbar />

  <main id="main-content">
    <Hero />
    <Skills />
    <Projects />
    <Terminal />
    <Contact />
  </main>

  <Footer />
  <AIAssistant />
</div>