<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Tab from '$lib/components/Tab.svelte';
  import PhotoStack from '$lib/components/PhotoStack.svelte';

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

  let activeGallery = $state<'lens' | 'people'>('lens');
  let selectedPhoto = $state<Photo | null>(null);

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
  <title>Gallery — Sama Ahmed</title>

  <meta
    name="description"
    content="A collection of little moments, places, and people worth remembering."
  />
</svelte:head>

<svelte:window on:keydown={handleKeydown} />

<main
  class="font-portfolio flex min-h-screen flex-col bg-[#48232C] p-4 pt-1 text-[#F5F3ED]"
>
  <Header dark />

  <div class="mx-auto w-full max-w-5xl flex-1 pt-14 pb-20">
    <!-- Intro -->
    <section class="page-reveal">
      <h1
        class="flex items-center gap-2 text-4xl font-medium tracking-tight md:text-5xl"
      >
        Gallery

        <span
          class="inline-flex text-lg text-[#C4CBAF] md:text-xl"
          aria-hidden="true"
        >
          ✷
        </span>
      </h1>

      <p class="mt-2 text-sm italic text-[#D4C0AD] md:text-base">
        a collection of things worth keeping
      </p>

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
      </div>
    </section>

    {#key activeGallery}
      <section class="gallery-reveal mt-10">
        <!-- Photo Gallery -->
        {#if activePhotos.length > 0}
          <PhotoStack photos={activePhotos} onopen={openPhoto} />
        {:else}
          <p class="text-sm italic text-[#D4C0AD]">
            a little collection is coming soon...
          </p>
        {/if}
      </section>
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
