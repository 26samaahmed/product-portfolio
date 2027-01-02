<script lang="ts">
  import Footer from '$lib/components/Footer.svelte';
  import HoppingStar from '$lib/components/HoppingStar.svelte';

  const stats = [
    {
      value: '30,000+',
      label: 'advisors on the platform',
      color: 'bg-[#F5F3ED]',
    },
    { value: '10+', label: 'usability issues found', color: 'bg-[#C4CBAF]' },
    { value: '50+', label: 'hackathon organizers led', color: 'bg-[#D4C0AD]' },
  ];
</script>

<svelte:head>
  <title>Sama Ahmed's Portfolio</title>

  <!-- Arabic web font for the greeting -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link
    rel="preconnect"
    href="https://fonts.gstatic.com"
    crossorigin="anonymous"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500&display=swap"
    rel="stylesheet"
  />

  <meta
    name="description"
    content="Sama Ahmed — UX researcher and builder creating thoughtful digital experiences."
  />
</svelte:head>

<main
  class="font-portfolio flex flex-1 flex-col bg-[#48232C] p-4 pt-0 text-[#F5F3ED]"
>
  <section
    class="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center py-10 md:py-14"
  >
    <!-- HERO: text + photo -->
    <div
      class="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-12"
    >
      <!-- LEFT -->
      <div class="max-w-3xl flex-1">
        <!-- Heading (hover for the translation) -->
        <h1
          title="Marhaba (مرحبا) means “hello” in Arabic"
          class="reveal delay-1 relative z-10 text-4xl font-medium md:text-5xl leading-tight tracking-tight"
        >
          <span class="arabic text-[1.05em]" lang="ar" dir="rtl">مرحبا</span>,
          I'm Sama
          <span class="whitespace-nowrap">Ahmed <HoppingStar /></span>
        </h1>

        <!-- Bio: job title, one-line subtitle, numbers -->
        <div class="reveal delay-2 mt-8 max-w-2xl">
          <p class="text-xl text-[#F5F3ED] md:text-2xl">
            UX Researcher at
            <span
              data-hop="title"
              class="inline-block font-medium text-[#C4CBAF]"
            >
              LPL Financial
            </span>
          </p>

          <p class="mt-2 text-base text-[#E9E3DA]">
            I turn thousands of pieces of advisor feedback into clearer, better
            products.
          </p>

          <ul class="mt-10 flex flex-wrap gap-6 pl-1">
            {#each stats as stat}
              <li
                data-hop="stat"
                class="flex h-32 w-28 flex-col items-center justify-end rounded-t-full rounded-b-2xl border border-[#C4CBAF]/60 bg-[#F5F3ED]/5 px-2 pb-4 text-center outline outline-1 outline-offset-4 outline-[#C4CBAF]/2 transition-transform duration-300 hover:-translate-y-1"
              >
                <p class="text-2xl text-[#F5F3ED]">{stat.value}</p>
                <p class="mt-1 text-[11px] leading-tight text-[#D4C0AD]">
                  {stat.label}
                </p>
              </li>
            {/each}
          </ul>
        </div>
      </div>

      <!-- RIGHT -->
      <div class="flex flex-col items-center md:ml-auto md:items-end">
        <!-- Photo (arch, no border) -->
        <img
          src="/about-me.jpg"
          alt="Sama Ahmed graduation"
          class="reveal-photo delay-photo aspect-[4/5] w-[220px] rounded-t-[999px] rounded-b-2xl object-cover object-[50%_65%] shadow-sm transition-transform duration-300 hover:-translate-y-1 md:w-[300px]"
        />

        <!-- Location -->
        <div class="reveal delay-4 mt-4 flex items-center gap-2">
          <span class="h-px w-5 bg-[#C4CBAF]"></span>

          <p class="text-xs tracking-wide text-[#D4C0AD] italic">
            based in Irvine & San Diego, CA
          </p>
        </div>
      </div>
    </div>
  </section>

  <Footer dark />
</main>

<style>
  .arabic {
    font-family:
      'IBM Plex Sans Arabic', 'Noto Sans Arabic', 'Geeza Pro', sans-serif;
  }

  @keyframes fade-up {
    from {
      opacity: 0;
      transform: translateY(10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fade-photo {
    from {
      opacity: 0;
      transform: translateY(6px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .reveal {
    opacity: 0;
    animation: fade-up 0.65s ease-out forwards;
  }

  .reveal-photo {
    opacity: 0;
    animation: fade-photo 0.8s ease-out forwards;
  }

  .delay-1 {
    animation-delay: 0.05s;
  }

  .delay-2 {
    animation-delay: 0.15s;
  }

  .delay-photo {
    animation-delay: 0.18s;
  }

  .delay-4 {
    animation-delay: 0.4s;
  }

  @media (prefers-reduced-motion: reduce) {
    .reveal,
    .reveal-photo {
      opacity: 1;
      animation: none;
    }
  }
</style>
