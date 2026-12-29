<script lang="ts">
  import type { Project } from '$lib/types';

  export let project: Project;

  let current = 0;
  let scroller: HTMLDivElement;

  $: slides = project.caseStudy ?? [];
  // +1 for the overview slide
  $: total = slides.length + 1;

  function goTo(index: number) {
    current = Math.max(0, Math.min(index, total - 1));
    scroller?.scrollTo({ top: 0 });
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') goTo(current + 1);
    if (event.key === 'ArrowLeft') goTo(current - 1);
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<div
  bind:this={scroller}
  class="min-h-0 flex-1 overflow-y-auto overscroll-contain"
>
  <!-- Slides share one grid cell, so the card keeps the height of the tallest -->
  <div class="grid px-6 py-8 md:px-10 md:py-10" aria-live="polite">
    <div class="slide" class:active={current === 0}>
      <h1
        id="project-title"
        class="flex flex-wrap items-center gap-3 text-3xl font-medium tracking-tight md:text-4xl"
      >
        {project.title}
        <span class="text-xl text-[#5E6B4E]" aria-hidden="true">✷</span>
      </h1>
      <div
        class="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[#48232C]/65"
      >
        <span>{project.role}</span>
        <span class="text-[#5E6B4E]" aria-hidden="true">•</span>
        <span>{project.duration}</span>
      </div>
      <p class="mt-6 max-w-2xl text-base leading-relaxed text-[#48232C]/85">
        {project.preview}
      </p>
    </div>

    {#each slides as slide, i}
      <div class="slide" class:active={current === i + 1}>
        <h2 class="text-2xl font-medium tracking-tight md:text-3xl">
          {slide.question}
        </h2>
        <p
          class="mt-5 max-w-2xl whitespace-pre-line text-base leading-relaxed text-[#48232C]/85"
        >
          {slide.answer}
        </p>
        {#if slide.image}
          <img
            src={slide.image.src}
            alt={slide.image.alt}
            class="mt-6 max-h-72 w-full rounded-lg object-contain"
          />
        {/if}
      </div>
    {/each}
  </div>
</div>

<footer
  class="flex shrink-0 items-center justify-between gap-4 border-t border-[#48232C]/15 px-6 py-4 md:px-10"
>
  <button
    class="arrow"
    on:click={() => goTo(current - 1)}
    disabled={current === 0}
    aria-label="Previous slide"
  >
    ←
  </button>

  <div class="flex items-center gap-1">
    {#each Array(total) as _, i}
      <button
        class="flex h-8 w-5 items-center justify-center"
        on:click={() => goTo(i)}
        aria-label={`Go to slide ${i + 1} of ${total}`}
        aria-current={current === i ? 'step' : undefined}
      >
        <span
          class="h-1.5 rounded-full transition-all duration-200 motion-reduce:transition-none {current ===
          i
            ? 'w-4 bg-[#5E6B4E]'
            : 'w-1.5 bg-[#48232C]/25'}"
        ></span>
      </button>
    {/each}
  </div>

  <button
    class="arrow"
    on:click={() => goTo(current + 1)}
    disabled={current === total - 1}
    aria-label="Next slide"
  >
    →
  </button>
</footer>

<style>
  .slide {
    grid-area: 1 / 1;
    min-width: 0;
    visibility: hidden;
    opacity: 0;
  }

  .slide.active {
    visibility: visible;
    opacity: 1;
    transition: opacity 200ms ease;
  }

  .arrow {
    width: 2.75rem;
    height: 2.75rem;
    border: 1px solid rgb(72 35 44 / 0.25);
    border-radius: 9999px;
  }

  .arrow:hover:not(:disabled) {
    background: rgb(72 35 44 / 0.08);
  }

  .arrow:disabled {
    opacity: 0.3;
  }

  @media (prefers-reduced-motion: reduce) {
    .slide.active {
      transition: none;
    }
  }
</style>
