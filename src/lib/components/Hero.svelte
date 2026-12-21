<script lang="ts">
  import { onMount } from 'svelte';
  import { fly, fade } from 'svelte/transition';
  import { projects } from '$lib/data/projects';
  import GraduationCap from '~icons/lucide/graduation-cap';
  import ShoppingBag from '~icons/lucide/shopping-bag';
  import Sun from '~icons/lucide/sun';
  import Award from '~icons/lucide/award';

  const achievements = [
    'Student Voice Leader, Middlesex University Dubai',
    'Shortlisted, IRENA Youth Forum 2027, Abu Dhabi',
    'Selected participant, Porsche Student Innovation Challenge 2026, Dubai',
    'Participant, KHDA x Lovable Higher Education Hackathon, Dubai Future Week 2026',
  ];

  // Svelte 5 State Runes
  let visible = $state(false);
  let typewriterText = $state('');
  let canvasEl: HTMLCanvasElement | undefined = $state();
  // Start off-canvas so particles aren't repelled from the top-left corner before the mouse moves
  let mouseX = $state(-1000);
  let mouseY = $state(-1000);

  const roles = [
    'Aspiring ML/AI Engineer',
    'MSc Data Science & AI @ MDX Dubai',
    'Software Engineer (React, Next.js, TS)',
    'Student Voice Leader',
    'Founder, The Solar Sizer',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let typeTimer: ReturnType<typeof setTimeout>;

  function typewrite() {
    const current = roles[roleIndex];
    if (!deleting) {
      typewriterText = current.slice(0, ++charIndex);
      if (charIndex === current.length) {
        deleting = true;
        typeTimer = setTimeout(typewrite, 2000);
        return;
      }
    } else {
      typewriterText = current.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    typeTimer = setTimeout(typewrite, deleting ? 50 : 90);
  }

  function initCanvas() {
    if (!canvasEl) return;
    const canvas = canvasEl;
    const ctx = canvas.getContext('2d')!;
    let w = 0, h = 0;
    let particles: {
      x: number; y: number; ox: number; oy: number;
      vx: number; vy: number; size: number; hue: number;
    }[] = [];

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      createParticles();
    };

    const createParticles = () => {
      particles = Array.from({ length: 150 }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        return { 
          x, y, ox: x, oy: y, 
          vx: 0, vy: 0, 
          size: Math.random() * 1.5 + 0.5, 
          hue: Math.random() * 60 + 220 
        };
      });
    };

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repel = dist < 120;

        if (repel) {
          const force = (120 - dist) / 120;
          p.vx -= (dx / (dist || 1)) * force * 2;
          p.vy -= (dy / (dist || 1)) * force * 2;
        }

        p.vx += (p.ox - p.x) * 0.02;
        p.vy += (p.oy - p.y) * 0.02;
        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, 0.6)`;
        ctx.fill();
      });

      particles.forEach((a, i) => {
        particles.slice(i + 1, i + 6).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 70) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - d / 70)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => { 
      cancelAnimationFrame(animId); 
      window.removeEventListener('resize', resize); 
    };
  }

  function handleMouseMove(e: MouseEvent) {
    const rect = canvasEl?.getBoundingClientRect();
    if (rect) {
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    }
  }

  onMount(() => {
    visible = true;
    typeTimer = setTimeout(typewrite, 800);
    const cleanup = initCanvas();
    return () => {
      clearTimeout(typeTimer);
      cleanup?.();
    };
  });
</script>

<section
  id="hero"
  aria-label="Interactive Hero Landing"
  class="relative min-h-screen flex items-center overflow-hidden mesh-gradient noise bg-slate-950"
  onmousemove={handleMouseMove}
>
  <canvas
    bind:this={canvasEl}
    class="absolute inset-0 w-full h-full"
    aria-hidden="true"
  ></canvas>

  <div class="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-12">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center">

      <!-- Left: Text content -->
      <div class="flex flex-col items-center lg:items-start text-center lg:text-left">
        {#if visible}
          <!-- Availability badge -->
          <div
            in:fly={{ y: 20, duration: 700, delay: 200 }}
            class="inline-flex items-center gap-2.5 glass rounded-full px-4 py-2 mb-8 border border-white/10"
          >
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span class="text-sm text-slate-300 font-medium">Seeking ML &amp; Applied AI internships in UAE</span>
          </div>

          <!-- Main heading -->
          <h1
            in:fly={{ y: 20, duration: 700, delay: 400 }}
            class="text-5xl md:text-7xl xl:text-8xl font-black text-white leading-[0.95] tracking-tight mb-6"
          >
            Building<br />
            <span class="gradient-text">digital</span><br />
            experiences
          </h1>

          <!-- Typewriter -->
          <div
            in:fly={{ y: 20, duration: 700, delay: 600 }}
            class="flex items-center justify-center lg:justify-start gap-3 mb-6"
          >
            <span class="w-8 h-px bg-indigo-500"></span>
            <span class="text-xl md:text-2xl text-indigo-400 font-semibold font-mono">
              {typewriterText}<span class="cursor-blink"></span>
            </span>
          </div>

          <!-- Description -->
          <p
            in:fly={{ y: 20, duration: 700, delay: 800 }}
            class="text-lg text-slate-400 max-w-lg leading-relaxed mb-10 mx-auto lg:mx-0"
          >
            I build web products and AI-enabled tools, from client e-commerce platforms to The Solar Sizer, a solar sizing tool built on NASA satellite data. I work with React, Next.js, TypeScript and Python, and I'm studying for an MSc in Data Science &amp; AI.
          </p>

          <!-- CTAs -->
          <div
            in:fly={{ y: 20, duration: 700, delay: 1000 }}
            class="flex flex-wrap justify-center lg:justify-start gap-4 mb-12"
          >
            <a
              href="#projects"
              onclick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              class="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-105 overflow-hidden shadow-lg shadow-indigo-500/25"
            >
              <span class="relative z-10">View Projects</span>
              <div class="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            
            <!-- GET IN TOUCH BUTTON -->
            <a
              href="#contact"
              onclick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              class="px-8 py-4 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-105 border border-white/20"
            >
              Get In Touch
            </a>

            <!-- CV DOWNLOAD BUTTON -->
            <a
              href="/resume.pdf" 
              download="Abdurrahaman_Jamiu_CV.pdf"
              target="_blank"
              class="px-8 py-4 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-105 border border-white/20 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download CV
            </a>
          </div>

          <!-- Stats -->
          <div
            in:fade={{ duration: 700, delay: 1200 }}
            class="flex items-center justify-center lg:justify-start gap-8"
          >
            {#each [
              { value: String(projects.length), label: 'Projects Built' },
              { value: '5', label: 'HNG Stages' },
              { value: '100%', label: 'Passion' },
            ] as stat}
              <div class="text-center">
                <div class="text-2xl font-black text-white">{stat.value}</div>
                <div class="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            {/each}
          </div>

          <!-- Achievements -->
          <ul
            in:fade={{ duration: 700, delay: 1400 }}
            aria-label="Achievements"
            class="mt-8 flex flex-col gap-2 items-center lg:items-start"
          >
            {#each achievements as item}
              <li class="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 border border-white/10 text-xs md:text-sm text-slate-300">
                <Award class="w-4 h-4 shrink-0 text-amber-400" />
                <span>{item}</span>
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      <!-- Right: Visual card stack -->
      {#if visible}
        <div
          in:fly={{ x: 50, duration: 900, delay: 600 }}
          class="hidden lg:flex items-center justify-center relative"
        >
          <div class="flex flex-col gap-6 w-96">
            <div class="self-end glass rounded-2xl p-5 w-56 animate-float-slow border border-white/10">
              <Sun class="w-6 h-6 mb-3 text-amber-400" />
              <div class="text-xs text-slate-400">Featured project</div>
              <div class="text-base font-bold text-white mt-0.5">The Solar Sizer</div>
              <div class="text-xs text-slate-400 mt-1 leading-snug">
                Solar sizing and quotes for Nigerian installers, built on 10 years of NASA data.
              </div>
            </div>

            <div class="self-start glass rounded-2xl p-5 w-56 animate-float-medium border border-white/10">
              <GraduationCap class="w-6 h-6 mb-3 text-purple-400" />
              <div class="text-xs text-slate-400">Currently studying</div>
              <div class="text-base font-bold text-white mt-0.5">MSc Data Science &amp; AI</div>
              <div class="text-xs text-slate-400 mt-1 leading-snug">
                Middlesex University Dubai, adding ML to a frontend foundation.
              </div>
            </div>

            <div class="self-end mr-8 glass rounded-2xl p-5 w-56 animate-float-fast border border-white/10">
              <ShoppingBag class="w-6 h-6 mb-3 text-emerald-400" />
              <div class="text-xs text-slate-400">Client work</div>
              <div class="text-base font-bold text-white mt-0.5">Ajoke Gold</div>
              <div class="text-xs text-slate-400 mt-1 leading-snug">
                Supabase-backed luxury jewelry store with /admin dashboard, live gold-price sync &amp; Stripe + PayPal checkout.
              </div>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>

  <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
    <div class="w-5 h-8 border border-slate-600 rounded-full flex justify-center pt-1.5">
      <div class="w-0.5 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
    </div>
  </div>
</section>

<style>
  @keyframes float-slow {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }
  @keyframes float-medium {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }
  @keyframes float-fast {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-16px); }
  }
  .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
  .animate-float-medium { animation: float-medium 4s ease-in-out infinite 1s; }
  .animate-float-fast { animation: float-fast 5s ease-in-out infinite 2s; }
  
  .glass {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .gradient-text {
    background: linear-gradient(to right, #6366f1, #a855f7, #ec4899);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .cursor-blink {
    display: inline-block;
    width: 2px;
    height: 1em;
    background-color: currentColor;
    margin-left: 2px;
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    from, to { opacity: 1; }
    50% { opacity: 0; }
  }
</style>