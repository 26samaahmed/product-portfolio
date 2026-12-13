<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Tab from '$lib/components/Tab.svelte';

  let selected = 'career';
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

  <!-- Same width as the home page and footer, so the edges line up -->
  <div
    class="mx-auto grid w-full max-w-5xl flex-1 content-start gap-12 pt-14 pb-14 md:grid-cols-12 md:gap-10"
  >
    <!-- LEFT: heading, tabs, text -->
    <div class="md:col-span-7">
      <!-- Heading -->
      <div class="page-reveal">
        <h1
          class="flex items-center gap-2 text-4xl font-medium tracking-tight md:text-5xl"
        >
          About

          <span class="text-xl text-[#C4CBAF]" aria-hidden="true"> ✷ </span>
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

      <!-- Content: one lead line, then a narrower reading column -->
      <div class="page-reveal delay-1">
        {#if selected === 'career'}
          <p class="text-xl leading-snug text-[#F5F3ED] md:text-xl">
            I studied Computer Science, and now I spend my days asking people
            how they use things.
          </p>

          <div
            class="mt-8 space-y-5 text-base leading-relaxed text-[#E9E3DA] md:text-base"
          >
            <p>
              I graduated from Cal State Fullerton in May 2026. Along the way I
              led
              <span class="font-medium text-[#C4CBAF]">
                cross-functional teams
              </span>, co-directed FullyHacks 2025, and was Web Lead for
              FullyBeyond 2024, our first student-run designathon.
            </p>

            <p>
              At
              <span class="font-medium text-[#C4CBAF]">LPL Financial</span>
              I started as a UX Research intern in summer 2025 and stayed on as a
              UX Researcher. Most of my time goes to interviewing financial advisors
              about where their workflows get frustrating. I'm also building a web
              app that puts our design team's AI resources in one place.
            </p>
          </div>
        {:else if selected === 'now'}
          <p class="text-xl leading-snug text-[#F5F3ED] md:text-xl">
            Mostly yoga, songs on repeat, and Miffy.
          </p>

          <div
            class="mt-8 space-y-5 text-base leading-relaxed text-[#E9E3DA] md:text-base"
          >
            <p>
              Outside of work I'm usually planning my next trip, listening to
              music, or picking up a new creative hobby. Lately that's yoga.
              Working out isn't really my thing, so this is the closest I'll get
              to being active.
            </p>

            <p>
              I replay songs way too much and get attached to shows for no good
              reason, k-dramas especially.
            </p>

            <p>
              Somehow I'm now a Miffy collector. It started with one small lamp
              and turned into a bunch of things I definitely didn't need but
              bought anyway.
            </p>

            <p>
              More than anything, I like trying new things. If something sounds
              fun, I'll probably end up doing it eventually. I'm also slowly
              learning patience and trusting the process.
            </p>
          </div>
        {:else}
          <p class="text-xl leading-snug text-[#F5F3ED] md:text-xl">
            A long list of things I have no idea how to do yet.
          </p>

          <ul
            class="mt-8 space-y-5 text-base leading-relaxed text-[#E9E3DA] md:text-base"
          >
            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true">
                ✷
              </span>
              <p>
                Write a song, even though I can't sing or play an instrument. I
                do have a guitar from my 20th birthday, so that's a start.
              </p>
            </li>

            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true">
                ✷
              </span>
              <p>
                Direct a movie, despite knowing nothing about filmmaking. In
                high school, whenever I read a book, I'd picture the characters'
                faces and build the scenes in my head, basically directing as I
                read.
              </p>
            </li>

            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true">
                ✷
              </span>
              <p>
                Retire in my 30s. Realistic? Probably not. Am I going to try
                anyway? Absolutely.
              </p>
            </li>

            <li class="flex gap-4">
              <span class="mt-1.5 text-sm text-[#C4CBAF]" aria-hidden="true">
                ✷
              </span>
              <p>
                Travel more and maybe end up in the countryside of Korea or
                Japan one day.
              </p>
            </li>
          </ul>
        {/if}
      </div>
    </div>

    <!-- RIGHT: photo -->
    <figure
      class="page-reveal delay-1 mx-auto mt-10 md:col-span-5 md:mx-0 md:ml-auto md:pt-2"
    >
      <img
        src="/about-me2.jpg"
        alt="Sama Ahmed at her graduation"
        class="reveal-photo delay-photo aspect-[4/5] w-[220px] rounded-t-[999px] rounded-b-2xl object-cover object-[50%_65%] shadow-sm transition-transform duration-300 hover:-translate-y-1 md:w-[300px]"
      />
    </figure>
  </div>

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
