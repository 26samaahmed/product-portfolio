<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import Footer from '$lib/components/Footer.svelte';
  import Tab from '$lib/components/Tab.svelte';
  import PhotoStack from '$lib/components/PhotoStack.svelte';

  import { top2026, allTime } from '$lib/data/favorites';
  import { songs } from '$lib/data/songs';

  type Photo = {
    src: string;
    alt: string;
  };

  // Photos taken by me
  const photos: Photo[] = [
    { src: '/photo-gallery/image1.jpg', alt: 'Photo 1' },
    { src: '/photo-gallery/image2.jpg', alt: 'Photo 2' },
    { src: '/photo-gallery/image3.jpg', alt: 'Photo 3' },
    { src: '/photo-gallery/image4.jpg', alt: 'Photo 4' },
    { src: '/photo-gallery/image5.jpg', alt: 'Photo 5' },
    { src: '/photo-gallery/image6.jpg', alt: 'Photo 6' },
    { src: '/photo-gallery/image7.jpg', alt: 'Photo 7' },
    { src: '/photo-gallery/image8.jpg', alt: 'Photo 8' },
    { src: '/photo-gallery/image9.jpg', alt: 'Photo 9' },
    { src: '/photo-gallery/image10.jpg', alt: 'Photo 10' },
    { src: '/photo-gallery/image11.jpg', alt: 'Photo 11' },
    { src: '/photo-gallery/image12.jpg', alt: 'Photo 12' },
    { src: '/photo-gallery/image13.jpg', alt: 'Photo 13' },
    { src: '/photo-gallery/image14.jpg', alt: 'Photo 14' },
    { src: '/photo-gallery/image15.jpg', alt: 'Photo 15' },
    { src: '/photo-gallery/image16.jpg', alt: 'Photo 16' },
  ];

  // Photos with friends and people
  const peoplePhotos: Photo[] = [
    { src: '/people-gallery/people1.jpg', alt: 'A moment with friends' },
    { src: '/people-gallery/people2.jpg', alt: 'A day out together' },
    { src: '/people-gallery/people3.jpg', alt: 'A group photo' },
    { src: '/people-gallery/people4.jpg', alt: 'A candid moment' },
    { src: '/people-gallery/people5.jpg', alt: 'A memory with friends' },
    { src: '/people-gallery/people6.jpg', alt: 'A day worth remembering' },
    { src: '/people-gallery/people7.jpg', alt: 'A moment with friends' },
    { src: '/people-gallery/people8.jpg', alt: 'A day out together' },
    { src: '/people-gallery/people9.jpg', alt: 'A group photo' },
    { src: '/people-gallery/people10.jpg', alt: 'A candid moment' },
    { src: '/people-gallery/people11.jpg', alt: 'A memory with friends' },
    { src: '/people-gallery/people12.jpg', alt: 'A day worth remembering' },
    { src: '/people-gallery/people13.jpg', alt: 'A group photo' },
    { src: '/people-gallery/people14.jpg', alt: 'A candid moment' },
    { src: '/people-gallery/people15.jpg', alt: 'A memory with friends' },
    { src: '/people-gallery/people16.jpg', alt: 'A day worth remembering' },
    { src: '/people-gallery/people17.jpg', alt: 'A memory with friends' },
    { src: '/people-gallery/people18.jpg', alt: 'A day worth remembering' },
  ];

  let activeGallery = $state<'lens' | 'people' | 'screen' | 'songs'>('lens');
  let selectedPhoto = $state<Photo | null>(null);

  let period = $state<'2026' | 'all'>('2026');
  const shows = $derived(period === '2026' ? top2026 : allTime);

  // Nudge a poster's crop: '0%' shows its left side, '100%' its right
  const focus: Record<string, string> = {
    '100 Days of Deception': '70% 50%',
    'Four Hands, Two Sonatas': '72% 28%',
    Soulmate: '85% 50%',
  };

  const activePhotos = $derived(
    activeGallery === 'lens' ? photos : peoplePhotos,
  );

  // Prevent background scrolling while lightbox is open
  $effect(() => {
    if (selectedPhoto) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  });

  function openPhoto(photo: Photo) {
    selectedPhoto = photo;
  }

  function closeLightbox() {
    selectedPhoto = null;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  }
</script>

<svelte:head>
  <title>Shelf — Sama Ahmed</title>

  <meta
    name="description"
    content="Photos, people, movies, shows, and songs worth keeping."
  />
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

<main
  class="font-portfolio flex flex-1 flex-col bg-[#48232C] p-4 pt-0 text-[#F5F3ED]"
>
  <div class="mx-auto w-full max-w-5xl flex-1 pt-14 pb-6 md:pt-24">
    <!-- Intro -->
    <section class="page-reveal">
      <h1
        class="flex items-center gap-2 text-4xl font-medium tracking-tight md:text-5xl"
      >
        Shelf

        <span
          class="inline-flex text-lg text-[#C4CBAF] md:text-xl"
          aria-hidden="true"
        >
          ✷
        </span>
      </h1>

      <!-- Tabs -->
      <div class="mt-8 flex flex-wrap gap-8">
        <Tab
          label="things I see"
          active={activeGallery === 'lens'}
          onClick={() => (activeGallery = 'lens')}
          dark
        />

        <Tab
          label="people I love"
          active={activeGallery === 'people'}
          onClick={() => (activeGallery = 'people')}
          dark
        />

        <Tab
          label="on screen"
          active={activeGallery === 'screen'}
          onClick={() => (activeGallery = 'screen')}
          dark
        />

        <Tab
          label="on repeat"
          active={activeGallery === 'songs'}
          onClick={() => (activeGallery = 'songs')}
          dark
        />
      </div>
    </section>

    {#key activeGallery}
      {#if activeGallery === 'screen'}
        <section class="gallery-reveal mt-10">
          <div
            class="mb-8 inline-flex rounded-full bg-[#F5F3ED]/10 p-1"
            role="group"
            aria-label="Time period"
          >
            {#each [['2026', '2026'], ['all', 'all time']] as [value, label]}
              <button
                type="button"
                aria-pressed={period === value}
                onclick={() => (period = value as '2026' | 'all')}
                class="cursor-pointer rounded-full px-4 py-1 text-xs transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C4CBAF]
                  {period === value
                  ? 'bg-[#F5F3ED] text-[#48232C]'
                  : 'text-[#D4C0AD] hover:text-[#F5F3ED]'}"
              >
                {label}
              </button>
            {/each}
          </div>
          <ul class="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5">
            {#each shows as item (item.title)}
              <li class="group text-center">
                <div
                  class="rounded-t-full rounded-b-2xl border border-[#C4CBAF]/50 p-1.5 transition-transform duration-300 group-hover:-translate-y-1"
                >
                  <img
                    src={item.image}
                    alt=""
                    style:object-position={focus[item.title] ?? 'center'}
                    class="aspect-[2/3] w-full rounded-t-full rounded-b-xl object-cover sepia-[.25] saturate-[.8] transition duration-300 group-hover:sepia-0 group-hover:saturate-100"
                  />
                </div>
                <p class="mt-2 text-sm leading-snug">{item.title}</p>
              </li>
            {/each}
          </ul>
        </section>
      {:else if activeGallery === 'songs'}
        <section class="gallery-reveal mt-10">
          <ol class="grid gap-x-12 md:grid-cols-2">
            {#each songs as song, i}
              <li class="border-b border-[#F5F3ED]/10">
                <a
                  href={`https://open.spotify.com/track/${song.id}`}
                  target="_blank"
                  rel="noreferrer"
                  class="group flex items-baseline gap-5 py-4"
                >
                  <span class="text-sm text-[#C4CBAF]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span class="min-w-0 flex-1">
                    <span class="block text-lg group-hover:text-[#C4CBAF]">
                      {song.title}
                    </span>
                    <span class="block text-sm text-[#D4C0AD]"
                      >{song.artist}</span
                    >
                  </span>
                  <span class="text-sm text-[#D4C0AD]" aria-hidden="true"
                    >↗</span
                  >
                </a>
              </li>
            {/each}
          </ol>
        </section>
      {:else}
        <section class="gallery-reveal mt-6 md:[zoom:0.8]">
          <PhotoStack photos={activePhotos} onopen={openPhoto} />
        </section>
      {/if}
    {/key}
  </div>

  <Footer dark />
</main>

{#if selectedPhoto}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1318]/95 p-5 md:p-10"
    transition:fade={{ duration: 220 }}
    role="presentation"
    onclick={closeLightbox}
  >
    <div
      class="relative flex max-h-full w-full max-w-6xl flex-col"
      transition:fly={{ y: 12, duration: 260 }}
      role="dialog"
      aria-modal="true"
      aria-label={selectedPhoto.alt}
    >
      <!-- Close -->
      <div class="mb-4 flex justify-end">
        <button
          type="button"
          onclick={closeLightbox}
          class="group flex items-center gap-2 text-sm text-[#D4C0AD] transition-colors duration-200 hover:text-[#F5F3ED]"
          aria-label="Close photo"
        >
          close

          <span
            class="text-lg text-[#C4CBAF] transition-transform duration-200 group-hover:rotate-90"
          >
            ×
          </span>
        </button>
      </div>

      <!-- Full photo -->
      <div class="min-h-0 flex-1 overflow-auto">
        <img
          src={selectedPhoto.src}
          alt={selectedPhoto.alt}
          class="mx-auto max-h-[82vh] w-auto max-w-full object-contain"
          onclick={(event) => event.stopPropagation()}
        />
      </div>
    </div>
  </div>
{/if}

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

  .gallery-reveal {
    animation: fade-up 0.4s ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    .page-reveal {
      opacity: 1;
      animation: none;
    }

    .gallery-reveal {
      animation: none;
    }
  }
</style>
