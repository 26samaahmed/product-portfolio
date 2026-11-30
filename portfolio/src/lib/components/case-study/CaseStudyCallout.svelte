<script lang="ts">
  import type { Snippet } from 'svelte';

  /** large: bigger type for a standout moment (e.g. the impact). */
  let {
    label = '',
    large = false,
    children
  }: { label?: string; large?: boolean; children: Snippet } = $props();
</script>

<aside class="rounded-xl border border-[#F5F3ED]/10 bg-[#F5F3ED]/5 p-6 md:p-8">
  {#if label}
    <p class="mb-4 flex items-center gap-2 text-sm italic text-[#D7C3B8]">
      {label}
      <span class="text-[#C4CBAF]" aria-hidden="true">✷</span>
    </p>
  {/if}

  <div
    class={large
      ? 'max-w-3xl space-y-4 text-xl leading-snug text-[#F5F3ED] md:text-2xl'
      : 'space-y-4 leading-relaxed'}
  >
    {@render children()}
  </div>
</aside>