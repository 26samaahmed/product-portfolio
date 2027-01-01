<script lang="ts">
  import '../app.css';
  import CustomCursor from '$lib/components/CustomCursor.svelte';
  import Header from '$lib/components/Header.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="/favicon.jpg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Anaheim:wght@400..800&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<CustomCursor />

<div class="font-portfolio flex min-h-screen flex-col bg-[#48232C]">
  <div class="px-4 pt-1">
    <Header dark />
  </div>

  {@render children?.()}
</div>
