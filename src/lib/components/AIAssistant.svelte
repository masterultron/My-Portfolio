<script lang="ts">
  import { fade, fly } from 'svelte/transition';

  interface Message {
    role: 'user' | 'assistant';
    content: string;
  }

  let isOpen = $state(false);
  let input = $state('');
  let messages = $state<Message[]>([
    {
      role: 'assistant',
      content: "Hi, I'm Nasibi, Abdurrahaman's AI concierge. Ask me about his projects, skills or experience, in any language you like.",
    },
  ]);
  let loading = $state(false);
  let chatEl = $state<HTMLDivElement>();



 const hardcodedQA: Record<string, string> = {
  "what are his best projects":
    `Here are Abdurrahaman's standout projects:

- The Solar Sizer: A web app that helps solar installers in Nigeria size systems and quote customers in minutes, built on 10 years of NASA satellite data. It's live and being field-tested with an installer in Kaduna.

- Nasībī (that's me!): A plain-Node.js multi-tenant LLM service and embeddable orb chat widget powered by Gemini, with code-enforced citation/refusal guardrails and auto-routed host-app tool actions. Live-embedded in My Ramadan Companion and first deployed in English, Arabic and French on Aurum Estates, a demo property website.

- FaL360 ERP: A full ERP system with multiple modules for FaLGates Limited, built with Laravel, Inertia.js, and React. Features weighbridge operations, stock receipts, and bin management.

- Ajoke Gold International: A full-stack luxury jewelry e-commerce platform for a UAE-based brand with a Supabase-backed 495-item catalog, mobile /admin dashboard, automated daily gold-price sync, server-verified Stripe + PayPal checkout, and Resend order emails.

- BricksTrade Property Developer: An editorial, cinematic brochure website for a real-estate developer, with a full-screen crossfade project slideshow, smart-scroll navigation, Framer Motion scroll-reveal animations (with reduced-motion support), and a serverless EmailJS contact form.

- WhisperBox: A secure messaging app where the server never sees plaintext, using RSA-OAEP, AES-GCM, and IndexedDB for private key storage.

- My Ramadan Companion: An offline-first Ramadan 2027 PWA built with React 19 and Vite, featuring 91 referenced duas, a 30-day calendar & .ics errands planner, Adhkar counter, 30-Juz Khatam tracker, daily reflections, and an embedded Nasībī AI guide.

Together they span enterprise systems, e-commerce, a real estate company's online brand presence, encrypted messaging, and spiritual tech, each solving a real problem with production-grade engineering.`,

  "tell me about the solar sizer":
    "The Solar Sizer helps solar installers in Nigeria size off-grid systems correctly and quote customers in minutes. Installers pick the customer's appliances, and it sizes the panels, batteries and inverter for Kaduna's cloudiest month using 10 years of NASA POWER satellite data, then creates a PDF quote in naira. Try it at the-solar-sizer-ng.streamlit.app.",

  "who is nasibi":
    "I'm Nasībī, a multi-tenant AI concierge service and embeddable orb widget Abdurrahaman built with Node.js and Gemini. I enforce code-level citation and refusal guardrails, auto-route between Q&A and live host-app actions, and I'm live-embedded in My Ramadan Companion as well as originally deployed in English, Arabic (RTL) and French on Aurum Estates, a demo luxury property site. Here on his portfolio, I answer questions about Abdurrahaman.",

  "tell me about fal360 erp":
    "FaL360 ERP is a full ERP system with multiple modules built for FaLGates Limited using Laravel, Inertia.js, and React. It covers weighbridge operations, stock receipts, bin management, and more.",

  
    "tell me about ajoke gold international":
    "Ajoke Gold International is a full-stack luxury jewelry e-commerce platform for a UAE-based brand, built with React, TypeScript, Vite, Supabase, and Netlify Functions. It includes a 495-item Supabase catalog, a mobile-friendly /admin dashboard for products and orders, automated daily gold-price sync with AED/USD/NGN pricing, server-verified Stripe and PayPal checkout, and idempotent Resend order emails.",

  "tell me about bricks trade property developer":
    "BricksTrade is an editorial, cinematic brochure website for a real-estate developer. It features a full-screen crossfade project slideshow, smart-scroll navigation, scroll-reveal animations via Framer Motion (with reduced-motion support), and a serverless EmailJS-powered contact form, with no backend required.",

  "tell me about whisperbox":
    "WhisperBox is a secure messaging app where the server never sees plaintext. It uses RSA-OAEP for key exchange, AES-GCM for message encryption, and IndexedDB to store private keys, meaning only the intended recipient can ever decrypt a message. Built with Next.js, TypeScript, and the Web Crypto API.",

  "is he available for hire":
    "Yes! Abdurrahaman is currently seeking ML & Applied AI internships in the UAE (remote, on-site, or hybrid), and is also open to freelance and full-time software engineering roles. Reach out at abdurrahamanjamiu75@outlook.com to connect.",

  "what is the ramadan companion":
    "My Ramadan Companion is an offline-first Ramadan 2027 Progressive Web App built with React 19, Vite, Framer Motion, and Workbox. It features 91 referenced duas across 8 Ramadan-moment chapters, a 30-day calendar & .ics errands planner, tactile Adhkar counter, 30-Juz Khatam tracker, 30 daily Seerah reflections, and an embedded Nasībī AI guide wired to live app actions.",

    "what is his experience":
    "Abdurrahaman was Frontend Lead at FaLGates Limited in Kaduna on a contract from August 2025 until it ended in June 2026, where he led frontend work on the FaL360 ERP modules. Since May 2026 he has freelanced, delivering projects like Ajoke Gold International and BricksTrade. He's now pursuing an MSc in Data Science and AI at Middlesex University Dubai, pairing frontend skills with ML. Reach out at abdurrahamanjamiu75@outlook.com to discuss working together.",

  "what is the ai page summarizer":
    "AI Page Summarizer is a Manifest V3 Chrome extension that summarizes any webpage using Google Gemini. It has per-URL caching, dark mode, and secure API key storage.",
};

  function getHardcodedAnswer(question: string): string | null {
    const normalized = question.toLowerCase().trim().replace(/[?!.,]/g, '');
    for (const [key, answer] of Object.entries(hardcodedQA)) {
      // Only treat a partial question as a match if it's long enough to be meaningful,
      // otherwise short inputs like "a" or "is" match an arbitrary canned answer.
      if (normalized.includes(key) || (normalized.length >= 12 && key.includes(normalized))) {
        return answer;
      }
    }
    return null;
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    input = '';
    messages = [...messages, { role: 'user', content: userMessage }];

    const hardcoded = getHardcodedAnswer(userMessage);
    if (hardcoded) {
      setTimeout(() => {
        messages = [...messages, { role: 'assistant', content: hardcoded }];
        setTimeout(() => {
          chatEl?.scrollTo({ top: chatEl.scrollHeight, behavior: 'smooth' });
        }, 50);
      }, 400);
      return;
    }

    loading = true;
    setTimeout(() => {
      chatEl?.scrollTo({ top: chatEl.scrollHeight, behavior: 'smooth' });
    }, 50);

    try {
      const conversationHistory = messages.slice(1).map(m => ({
        role: m.role,
        content: m.content,
      }));

      // The API key and system prompt live on the server (src/routes/api/chat).
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory }),
      });

      if (!response.ok) {
        throw new Error(`Chat request failed (${response.status})`);
      }

      const { reply } = (await response.json()) as { reply: string };

      messages = [...messages, { role: 'assistant', content: reply }];
    } catch (err) {
      console.error('AI error:', err);
      messages = [
        ...messages,
        {
          role: 'assistant',
          content:
            "I'm having a connection issue. You can reach Abdurrahaman directly at abdurrahamanjamiu75@outlook.com",
        },
      ];
    } finally {
      loading = false;
      setTimeout(() => {
        chatEl?.scrollTo({ top: chatEl.scrollHeight, behavior: 'smooth' });
      }, 50);
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const suggestions = [
    "What are his best projects?",
    "Tell me about The Solar Sizer",
    "Is he available for hire?",
    "Who is Nasibi?",
  ];
</script>

<div class="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

  {#if isOpen}
    <div
      transition:fly={{ y: 20, duration: 300 }}
      class="w-80 md:w-96 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden"
      style="height: 500px;"
    >

      <!-- Header -->
      <div class="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <!-- Left: avatar + name -->
        <div class="flex items-center gap-2.5">
          <span class="nasibi-orb w-8 h-8" aria-hidden="true"></span>
          <div>
            <p class="text-white font-bold text-sm leading-tight">Nasibi</p>
            <p class="text-white/70 text-xs leading-tight">Abdurrahaman's AI concierge</p>
          </div>
        </div>

        <!-- Right: clear + close buttons -->
        <div class="flex items-center gap-2">
          <button
            onclick={() => {
              messages = [{
                role: 'assistant',
                content: "Hi, I'm Nasibi, Abdurrahaman's AI concierge. Ask me about his projects, skills or experience, in any language you like.",
              }];
            }}
            class="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Clear conversation"
            title="Clear chat"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 .49-3.51"/>
            </svg>
          </button>

          <button
            onclick={() => isOpen = false}
            class="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition-colors leading-none"
            aria-label="Close chat"
          >
            ✕
          </button>
        </div>
      </div>
      <!-- /Header -->

      <!-- Messages area -->
      <div
        bind:this={chatEl}
        class="flex-1 overflow-y-auto p-3 space-y-3 min-h-0"
      >
        {#each messages as msg}
          <div class="flex items-end gap-2 {msg.role === 'user' ? 'justify-end' : 'justify-start'}">
            {#if msg.role === 'assistant'}
              <span class="nasibi-orb w-6 h-6 flex-shrink-0" aria-hidden="true"></span>
            {/if}
            <div
              class="max-w-[75%] px-3 py-2 text-sm leading-relaxed {
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-2xl rounded-br-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-2xl rounded-bl-none'
              }"
            >
              {msg.content}
            </div>
          </div>
        {/each}

        {#if loading}
          <div class="flex items-end gap-2 justify-start">
            <span class="nasibi-orb w-6 h-6 flex-shrink-0" aria-hidden="true"></span>
            <div class="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-1">
              <div class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
              <div class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
              <div class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
            </div>
          </div>
        {/if}

        {#if messages.length === 1 && !loading}
          <div class="flex flex-wrap gap-1.5 pt-1">
            {#each suggestions as suggestion}
              <button
                onclick={() => { input = suggestion; sendMessage(); }}
                class="text-xs px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-full border border-indigo-100 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
              >
                {suggestion}
              </button>
            {/each}
          </div>
        {/if}
      </div>
      <!-- /Messages area -->

      <!-- Input area -->
      <div class="p-3 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
        <div class="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2">
          <input
            bind:value={input}
            onkeydown={handleKeydown}
            placeholder="Ask me anything..."
            maxlength="1000"
            disabled={loading}
            class="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none disabled:opacity-50 min-w-0"
            aria-label="Chat input"
          />
          <button
            onclick={sendMessage}
            disabled={!input.trim() || loading}
            class="w-7 h-7 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 rounded-lg flex items-center justify-center transition-colors flex-shrink-0"
            aria-label="Send message"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <p class="text-center text-[10px] text-gray-400 mt-1.5">Powered by Cohere AI</p>
      </div>
      <!-- /Input area -->

    </div>
  {/if}

  <!-- Toggle button -->
  <button
    onclick={() => isOpen = !isOpen}
    class="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-2xl shadow-lg shadow-indigo-500/30 flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 active:scale-95"
    aria-label="{isOpen ? 'Close' : 'Open'} Nasibi, the AI concierge"
  >
    {#if isOpen}
      <span transition:fade={{ duration: 150 }} class="text-white text-lg">✕</span>
    {:else}
      <span transition:fade={{ duration: 150 }} class="flex"><span class="nasibi-orb w-9 h-9" aria-hidden="true"></span></span>
    {/if}
  </button>

</div>

<style>
  .nasibi-orb {
    display: inline-block;
    border-radius: 9999px;
    background: radial-gradient(circle at 32% 30%, #fff7e6 0%, #f5c27a 28%, #e0708a 62%, #7b4bd6 100%);
    box-shadow: 0 0 12px rgba(245, 194, 122, 0.55);
  }
</style>
