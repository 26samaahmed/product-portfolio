<script lang="ts">
  import { onMount } from 'svelte';

  let star: HTMLButtonElement;
  let trip: Animation | undefined;
  let burst = $state(0);

  function hop() {
    trip?.cancel();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const home = star.getBoundingClientRect();

    // LPL Financial first, then each number from left to right
    const targets = [
      ...document.querySelectorAll<HTMLElement>('[data-hop="title"]'),
      ...document.querySelectorAll<HTMLElement>('[data-hop="stat"]'),
    ];

    const spots = targets.map((target) => {
      const box = target.getBoundingClientRect();
      return {
        x: box.left + box.width / 2 - home.left - home.width / 2,
        y: box.top - home.top - home.height * 0.75,
      };
    });
    spots.push({ x: 0, y: 0 }); // back beside your name

    const at = (x: number, y: number, turn: number) =>
      `translate(${x}px, ${y}px) rotate(${turn}deg)`;

    const frames: Keyframe[] = [{ transform: at(0, 0, 0), easing: 'ease-out' }];
    let from = { x: 0, y: 0 };

    spots.forEach((to, i) => {
      const peak = Math.min(from.y, to.y) - 36;
      frames.push(
        {
          transform: at((from.x + to.x) / 2, peak, i * 180 + 90),
          easing: 'ease-in',
        },
        { transform: at(to.x, to.y, (i + 1) * 180), easing: 'ease-out' },
      );
      from = to;
    });

    const duration = 4000;
    trip = star.animate(frames, { duration });

    // Each target gets bumped down, springs up and flashes as the star lands
    // Each target dips as the star lands on it
    targets.forEach((target, i) => {
      target.animate(
        [{ translate: '0 0' }, { translate: '0 5px' }, { translate: '0 0' }],
        {
          duration: 260,
          delay: (duration * (i + 1) * 2) / (frames.length - 1),
        },
      );
    });
  }

  function pop() {
    burst += 1;
    hop();
  }

  onMount(() => {
    // Wait for the page's entrance animations to finish
    const timer = setTimeout(hop, 900);
    // Phones fire "resize" when the address bar hides, so only react to width
    let width = window.innerWidth;
    const reset = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      trip?.cancel();
    };
    window.addEventListener('resize', reset);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', reset);
      trip?.cancel();
    };
  });
</script>

<button
  bind:this={star}
  type="button"
  onclick={pop}
  class="relative inline-flex cursor-pointer text-2xl text-[#C4CBAF] md:text-3xl"
  aria-label="Play the star animation"
>
  ✷
  {#key burst}
    {#if burst}
      {#each [0, 60, 120, 180, 240, 300] as angle}
        <span class="bit" style="--angle: {angle}deg" aria-hidden="true">✦</span
        >
      {/each}
    {/if}
  {/key}
</button>

<style>
  .bit {
    position: absolute;
    inset: 0;
    margin: auto;
    width: 1em;
    height: 1em;
    line-height: 1;
    font-size: 0.5em;
    pointer-events: none;
    animation: burst 0.6s ease-out forwards;
  }

  @keyframes burst {
    from {
      opacity: 1;
      transform: rotate(var(--angle)) translateY(0);
    }
    to {
      opacity: 0;
      transform: rotate(var(--angle)) translateY(-40px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bit {
      display: none;
    }
  }
</style>
