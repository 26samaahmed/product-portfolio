<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Tab from '$lib/components/Tab.svelte';

  let selected = 'career';

  // One photo per tab
  const photos = [
    {
      tab: 'career',
      src: '/about-me2.jpg',
      alt: 'Sama Ahmed sitting at a café table beside an olive tree',
    },
    {
      tab: 'now',
      src: '/about-me3.jpg',
      alt: 'Sama Ahmed in front of a building strung with lights at night',
    },
    {
      tab: 'someday',
      src: '/about-me4.jpg',
      alt: 'Sama Ahmed outside a traditional Korean house',
    },
  ];
</script>

<svelte:head>
  <title>About — Sama Ahmed</title>
  <meta
    name="description"
    content="A little more about Sama Ahmed, her career, creative interests, and things she hopes to do someday."
  />
</svelte:head>

<main
  class="font-portfolio flex min-h-screen flex-col bg-[#48232C] p-4 pt-1 text-[#F5F3ED]"
>
  <Header dark />

  <!-- Match landing page layout -->
  <section
    class="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-10 py-10 md:flex-row md:items-center md:justify-between md:gap-12 md:py-14"
  >
    <!-- LEFT: Content -->
    <div class="min-w-0 max-w-xl flex-1">
      <div class="page-reveal">
        <h1
          class="flex items-center gap-2 text-4xl font-medium tracking-tight md:text-5xl"
        >
          About Me

          <span class="text-xl text-[#C4CBAF]" aria-hidden="true">✷</span>
        </h1>

        <!-- Tabs -->
        <div class="mt-6 mb-10 flex flex-wrap gap-8">
          <Tab
            label="career"
            active={selected === 'career'}
            onClick={() => (selected = 'career')}
            dark
          />

          <Tab
            label="now"
            active={selected === 'now'}
            onClick={() => (selected = 'now')}
            dark
          />

          <Tab
            label="someday"
            active={selected === 'someday'}
            onClick={() => (selected = 'someday')}
            dark
          />
        </div>
      </div>

      <!--
        All three tabs share ONE grid cell, so the box is always as tall as the
        longest tab. Switching tabs just cross-fades; nothing moves or resizes.
      -->
      <div class="page-reveal delay-1 grid">
        <!-- CAREER -->
        <div
          class="col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none
            {selected === 'career'
            ? 'visible opacity-100'
            : 'invisible opacity-0'}"
        >
          <p class="text-base leading-relaxed text-[#E9E3DA]">
            I have a bachelor's in Computer Science, and now I'm a UX Researcher
            on the advisor feedback team, where I often analyze feedback from
            our advisors to improve their experience.
          </p>

          <div class="mt-5 space-y-5 text-base leading-relaxed text-[#E9E3DA]">
            <p>
              I graduated from Cal State Fullerton in May 2026. Along the way I
              led cross-functional teams, co-directed
              <span class="font-medium text-[#C4CBAF]">FullyHacks 2025</span>,
              and was Web Lead for FullyBeyond 2024, our first student-run
              designathon.
            </p>

            <p>
              At
              <span class="font-medium text-[#C4CBAF]">LPL Financial</span>, I
              started as an intern in summer 2025 and joined full-time in July
              2026. My favorite part is being client-facing and hearing
              firsthand what works and what doesn't.
            </p>
          </div>
        </div>

        <!-- NOW -->
        <div
          class="col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none
            {selected === 'now'
            ? 'visible opacity-100'
            : 'invisible opacity-0'}"
        >
          <div class="mt-0 space-y-5 text-base leading-relaxed text-[#E9E3DA]">
            <p>
              Outside of work, I'm usually planning my next trip, listening to
              music, or trying to be active in some way. Lately, that's
              badminton and hiking.
            </p>

            <p>
              I live, laugh, love k-dramas, and haven't stopped watching since
              2022. I'm also a certified Miffy collector. It started with one
              small lamp and turned into a Miffy army in my room.
            </p>

            <p>
              I'm currently learning to play the guitar so one day I can cover
              wave to earth songs. I'm also trying to get back into reading.
            </p>
          </div>
        </div>

        <!-- SOMEDAY -->
        <div
          class="col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none
            {selected === 'someday'
            ? 'visible opacity-100'
            : 'invisible opacity-0'}"
        >
          <p class="text-base leading-relaxed text-[#E9E3DA]">
            Things I'd love to do someday.
          </p>

          <ul class="mt-5 space-y-3 text-base leading-relaxed text-[#E9E3DA]">
            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true"
                >✷</span
              >
              <p>
                Cover a song, even though I can't play an instrument. I do have
                a guitar from my 20th birthday, so that's at least a start.
              </p>
            </li>

            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true"
                >✷</span
              >
              <p>
                Be fluent in a third language (hopefully Korean). One goal is to
                be able to watch k-dramas while multitasking.
              </p>
            </li>

            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true"
                >✷</span
              >
              <p>Retire in my 30s or 40s. Realistic? I want to believe so.</p>
            </li>

            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true"
                >✷</span
              >
              <p>
                Travel more and maybe end up in the countryside of Korea or
                Japan one day.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- RIGHT: Photos stacked in one spot, cross-fading with the tabs -->
    <figure
      class="page-reveal delay-1 flex flex-col items-center md:ml-auto md:items-end"
    >
      <div
        class="grid w-[220px] transition-transform duration-300 hover:-translate-y-1 md:w-[300px]"
      >
        {#each photos as photo}
          <img
            src={photo.src}
            alt={photo.alt}
            aria-hidden={selected !== photo.tab}
            class="col-start-1 row-start-1 aspect-[4/5] w-full rounded-t-[999px] rounded-b-2xl object-cover object-[50%_65%] shadow-sm transition-opacity duration-500 ease-out motion-reduce:transition-none
              {selected === photo.tab ? 'opacity-100' : 'opacity-0'}"
          />
        {/each}
      </div>

      <a href="/work" class="group mt-4 flex items-center gap-2">
        <span
          class="text-xs tracking-wide text-[#D4C0AD] italic underline decoration-[#C4CBAF] underline-offset-4 group-hover:text-[#F5F3ED]"
        >
          see my work
        </span>
        <span
          class="text-xs text-[#C4CBAF] transition-transform duration-500 group-hover:rotate-180 motion-reduce:transition-none"
          aria-hidden="true">✷</span
        >
      </a>
    </figure>
  </section>

  <Footer dark />
</main>

<style>
  @keyframes fade-up {
    from {
      opacity: 0;
      transform: translateY(8px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .page-reveal {
    opacity: 0;
    animation: fade-up 0.6s ease-out forwards;
  }

  .delay-1 {
    animation-delay: 0.1s;
  }

  @media (prefers-reduced-motion: reduce) {
    .page-reveal {
      opacity: 1;
      animation: none;
    }
  }
</style>
