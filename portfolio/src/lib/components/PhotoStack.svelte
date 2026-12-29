<script module lang="ts">
  // Lives outside the component, so it survives switching tabs
  const remembered = new Map<string, number>();
</script>

<script lang="ts">
  import { tick } from 'svelte';

  type Photo = { src: string; alt: string };

  let {
    photos,
    onopen,
  }: {
    photos: Photo[];
    onopen: (photo: Photo) => void;
  } = $props();

  // Pick up where this gallery was left
  let index = $state(remembered.get(photos[0]?.src) ?? 0);

  $effect(() => {
    remembered.set(photos[0]?.src, index);
  });
  let moving = $state<number | null>(null);
  let cards: HTMLDivElement[] = [];

  const tilts = [-5, 4, -2, 6, -4];
  const nudges = [-14, 12, -6, 16, -10];

  const depthOf = (i: number) => (i - index + photos.length) % photos.length;

  function resting(i: number) {
    const depth = depthOf(i);
    const turn = depth === 0 ? 0 : tilts[i % tilts.length];
    const nudge = depth === 0 ? 0 : nudges[i % nudges.length];

    return `translate(${nudge}px, ${Math.min(depth, 4) * 3}px) rotate(${turn}deg) scale(1)`;
  }

  function cardStyle(i: number) {
    const depth = depthOf(i);
    // Keep the bottom card visible, so a tucked photo doesn't blink away
    const shown = depth < 5 || depth === photos.length - 1;
    const transition =
      moving === i
        ? 'none'
        : 'transform 750ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease';

    return `
      z-index: ${photos.length - depth};
      opacity: ${shown ? 1 : 0};
      transform: ${resting(i)};
      transition: ${transition};
    `;
  }

  // Slide one card out to the side, change its layer there, then bring it in
  async function shuffle(card: number, newIndex: number, goingBack: boolean) {
    if (moving !== null || photos.length < 2) return;

    const fromTransform = resting(card);
    // Going forward, the card must start above the new top photo
    const fromZ = goingBack ? photos.length - depthOf(card) : photos.length + 1;

    moving = card;
    index = newIndex;
    await tick();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      moving = null;
      return;
    }

    const toZ = goingBack ? photos.length + 1 : photos.length - depthOf(card);
    const out = 'translate(68%, -7%) rotate(8deg) scale(0.75)';

    const animation = cards[card].animate(
      [
        {
          transform: fromTransform,
          zIndex: fromZ,
          opacity: 1,
          easing: 'cubic-bezier(0.45, 0, 0.55, 1)',
        },
        { transform: out, zIndex: fromZ, opacity: 1, offset: 0.5 },
        {
          transform: out,
          zIndex: toZ,
          opacity: 1,
          offset: 0.501,
          easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
        },
        { transform: resting(card), zIndex: toZ, opacity: 1 },
      ],
      { duration: 850 },
    );

    animation.onfinish = () => (moving = null);
  }

  function shuffleNext() {
    shuffle(index, (index + 1) % photos.length, false);
  }

  function shufflePrevious() {
    const last = (index - 1 + photos.length) % photos.length;
    shuffle(last, last, true);
  }
</script>

<div class="flex flex-col items-center gap-12 py-3">
  <div class="relative h-[min(48vh,26rem)] w-[88%] max-w-xl">
    {#each photos as photo, i (photo.src)}
      {@const top = i === index}
      {@const depth = depthOf(i)}
      {@const near = depth <= 5 || depth >= photos.length - 2}

      <div
        bind:this={cards[i]}
        class="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={cardStyle(i)}
      >
        <div class="relative flex max-h-full max-w-full">
          <button
            type="button"
            class="pointer-events-auto flex max-h-full max-w-full cursor-pointer overflow-hidden rounded-sm shadow-lg shadow-black/30"
            onclick={shuffleNext}
            tabindex={top ? 0 : -1}
            aria-hidden={!top}
            aria-label={`${photo.alt}. Show the next photo`}
          >
            <img
              src={near ? photo.src : undefined}
              fetchpriority={top ? 'high' : 'auto'}
              alt={photo.alt}
              class="max-h-[min(48vh,26rem)] min-h-0 max-w-full object-contain"
              decoding="async"
            />
          </button>

          {#if top && moving === null}
            <button
              type="button"
              class="pointer-events-auto absolute top-2 right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#2A1318]/70 text-[#F5F3ED] hover:bg-[#2A1318]"
              onclick={() => onopen(photo)}
              aria-label={`View ${photo.alt} full size`}
            >
              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </button>
          {/if}
        </div>
      </div>
    {/each}
  </div>

  <div
    class="flex w-[88%] max-w-[32rem] items-center justify-between text-sm text-[#D4C0AD]"
  >
    <button
      type="button"
      class="cursor-pointer hover:text-[#F5F3ED]"
      onclick={shufflePrevious}
      disabled={moving !== null}
    >
      back
    </button>

    <span aria-live="polite">
      {index + 1} of {photos.length}
    </span>

    <button
      type="button"
      class="cursor-pointer hover:text-[#F5F3ED]"
      onclick={shuffleNext}
      disabled={moving !== null}
    >
      next
    </button>
  </div>
</div>
