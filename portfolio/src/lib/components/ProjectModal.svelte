<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  import type { Project } from '$lib/types';
  import AudioPlayer from '$lib/components/AudioPlayer.svelte';
  import CaseStudySlides from '$lib/components/CaseStudySlides.svelte';
  import { audioSegments } from '$lib/data/audioSegments';

  export let project: Project;
  export let onClose: () => void;

  // Respect reduced-motion for the open/close transitions
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeAudioElement: HTMLAudioElement | null = null;
  let closeButton: HTMLButtonElement;

  function handleAudioPlay(audioElement: HTMLAudioElement) {
    if (activeAudioElement && activeAudioElement !== audioElement) {
      activeAudioElement.pause();
    }

    activeAudioElement = audioElement;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      onClose();
    }
  }

  onMount(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButton.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  });
</script>

<svelte:window on:keydown={handleKeydown} />

<div
  transition:fade|global={{ duration: reduceMotion ? 0 : 220 }}
  class="font-portfolio fixed inset-0 z-50 flex items-center justify-center bg-[#2A1318]/70 p-0 backdrop-blur-sm md:p-8"
>
  <button
    class="absolute inset-0 h-full w-full cursor-default"
    aria-label="Close project"
    tabindex="-1"
    on:click={onClose}
  ></button>

  <!-- Full screen on mobile; on desktop the card sizes to its content -->
  <section
    transition:fly|global={{
      y: 10,
      duration: reduceMotion ? 0 : 260,
      easing: cubicOut,
    }}
    role="dialog"
    aria-modal="true"
    aria-label={project.title}
    class="relative z-10 flex h-full w-full max-w-5xl flex-col overflow-hidden border-[#48232C]/10 bg-[#F5F3ED] text-[#48232C] shadow-2xl md:h-auto md:max-h-[85vh] md:rounded-2xl md:border"
  >
    <!-- Top bar -->
    <header
      class="flex shrink-0 items-center justify-between px-6 pt-5 md:px-10 md:pt-6"
    >
      <span class="text-sm italic text-[#48232C]/75">{project.category}</span>

      <button
        bind:this={closeButton}
        type="button"
        on:click={onClose}
        class="group inline-flex items-center gap-2 text-sm text-[#48232C]/75 transition-colors duration-200 hover:text-[#48232C]"
        aria-label="Close project"
      >
        <span>close</span>
        <span
          class="text-lg transition-transform duration-200 group-hover:rotate-90"
        >
          ×
        </span>
      </button>
    </header>

    {#if project.type !== 'audio' && project.caseStudy?.length}
      <CaseStudySlides {project} />
    {:else}
      <!-- Scrollable content -->
      <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div class="px-6 pb-10 pt-6 md:px-10 md:pb-12 md:pt-8">
          <!-- Project introduction -->
          <h1
            class="flex flex-wrap items-center gap-3 text-3xl font-medium tracking-tight md:text-4xl"
          >
            {project.title}
            <span class="text-xl text-[#5E6B4E]" aria-hidden="true">✷</span>
          </h1>

          <div
            class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#48232C]/75"
          >
            <span>{project.role}</span>
            <span class="text-[#5E6B4E]">•</span>
            <span>{project.duration}</span>
          </div>

          <p class="mt-6 text-base leading-relaxed text-[#48232C]/85">
            {project.preview}
          </p>

          <div class="my-9 h-px bg-[#48232C]/15"></div>

          <!-- Audio project -->
          {#if project.type === 'audio'}
            <div>
              <p class="mb-6 text-sm italic text-[#48232C]/75">
                a little something to listen to ↓
              </p>

              {#each audioSegments as segment, index}
                <AudioPlayer {segment} onPlay={handleAudioPlay} light />

                {#if index < audioSegments.length - 1}
                  <div class="ml-12 h-px bg-[#48232C]/10 md:ml-16"></div>
                {/if}
              {/each}
            </div>

            <!-- Case study work in progress -->
          {:else}
            <div
              class="flex items-start gap-3 text-sm text-[#48232C]/75 md:text-base"
            >
              <p class="leading-relaxed">
                The full case study is still taking shape. I'm putting together
                the details, process, and thinking behind this project, so stay
                tuned!
              </p>
            </div>
          {/if}
        </div>
      </div>
    {/if}
  </section>
</div>
