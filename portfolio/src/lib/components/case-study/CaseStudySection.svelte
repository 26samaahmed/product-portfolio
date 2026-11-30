<script lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * children: the text column.
   * wide (optional): full-width content that sits under the heading + text row,
   * for figures, step rows and card grids that need more room.
   */
  let {
    heading,
    id,
    children,
    wide
  }: {
    heading: string;
    id?: string;
    children: Snippet;
    wide?: Snippet;
  } = $props();
</script>

<section
  {id}
  class="mt-12 border-t border-[#F5F3ED]/10 pt-10 md:grid md:grid-cols-[15rem_minmax(0,1fr)] md:gap-x-12"
>
  <!-- Pinned only when there is no full-width content below, so it never overlaps it. -->
  <h2
    class="text-xl font-medium tracking-tight md:self-start md:text-2xl {wide
      ? ''
      : 'md:sticky md:top-8'}"
  >
    {heading}
  </h2>

  <div
    class="cs-body mt-5 space-y-5 text-base leading-relaxed text-[#E7E1DA] md:mt-0 md:text-lg"
  >
    {@render children()}
  </div>

  {#if wide}
    <div class="mt-8 md:col-span-2 md:mt-10">
      {@render wide()}
    </div>
  {/if}
</section>

<style>
  .cs-body > :global(ul) {
    list-style: disc;
    padding-left: 1.25rem;
  }

  .cs-body > :global(ol) {
    list-style: decimal;
    padding-left: 1.25rem;
  }

  .cs-body > :global(ul li::marker),
  .cs-body > :global(ol li::marker) {
    color: #c4cbaf;
  }

  .cs-body > :global(ul li),
  .cs-body > :global(ol li) {
    margin-top: 0.4rem;
  }
</style>