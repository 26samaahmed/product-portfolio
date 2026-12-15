<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import PrimaryLink from '$lib/components/PrimaryLink.svelte';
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
  class="font-portfolio flex min-h-screen flex-col bg-[#48232C] p-4 pt-1 text-[#F5F3ED]"
>
  <Header dark />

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
          class="group reveal delay-1 flex items-center gap-3 text-5xl font-medium leading-tight tracking-tight"
        >
          <span
            ><span class="arabic text-[1.05em]" lang="ar" dir="rtl">مرحبا</span
            >, I'm Sama Ahmed</span
          >

          <span
            class="inline-flex translate-y-[1px] items-center text-2xl text-[#C4CBAF] transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110 md:text-3xl"
            aria-hidden="true"
          >
            ✷
          </span>
        </h1>

        <!-- Bio: job title + one-line subtitle -->
        <div class="reveal delay-2 mt-8 max-w-2xl">
          <p class="text-xl text-[#F5F3ED] md:text-2xl">
            UX Researcher at
            <span class="font-medium text-[#C4CBAF]"> LPL Financial </span>
          </p>

          <p class="mt-2 text-base text-[#E9E3DA]">
            I interview financial advisors to find where workflows get
            frustrating.
          </p>
        </div>

        <!-- Main Links -->
        <div class="reveal delay-3 mt-10 flex flex-wrap gap-4">
          <PrimaryLink href="/work" label="My Work" dark>
            <span
              slot="icon-right"
              class="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </PrimaryLink>

          <PrimaryLink href="/about-me" label="About Me" dark>
            <span
              slot="icon-right"
              class="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </PrimaryLink>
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
            based in irvine + san diego
          </p>

          <span class="text-xs text-[#C4CBAF]">✷</span>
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

  .delay-3 {
    animation-delay: 0.25s;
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
