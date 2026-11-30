<script lang="ts">
  /** Leave src empty to show a placeholder while drafting. */
  let {
    src = '',
    alt = '',
    caption = ''
  }: { src?: string; alt?: string; caption?: string } = $props();
</script>

<figure>
  {#if src}
    <img
      {src}
      {alt}
      loading="lazy"
      class="w-full rounded-xl border border-[#F5F3ED]/15"
    />
  {:else}
    <div
      class="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-[#F5F3ED]/25 bg-[#F5F3ED]/5"
    >
      <span class="text-sm italic text-[#D7C3B8]">add image</span>
    </div>
  {/if}

  {#if caption}
    <figcaption class="mt-3 text-sm italic text-[#D7C3B8]">
      {caption}
    </figcaption>
  {/if}
</figure>