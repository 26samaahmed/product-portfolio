<script lang="ts">
  /** One finding: a claim, the advisor words behind it, and what it meant. */
  let {
    title,
    quote,
    takeaway = '',
    source = 'MyRepChat advisor'
  }: {
    title: string;
    quote: string;
    takeaway?: string;
    source?: string;
  } = $props();
</script>

<article
  class="flex flex-col rounded-xl border border-[#F5F3ED]/10 bg-[#F5F3ED]/5 p-6"
>
  <h3 class="text-lg font-medium leading-snug text-[#F5F3ED]">{title}</h3>

  <blockquote class="mt-4 border-l-2 border-[#C4CBAF]/50 pl-4">
    <p class="italic leading-relaxed text-[#E7E1DA]">“{quote}”</p>
    <footer class="mt-1 text-sm text-[#D7C3B8]">{source}</footer>
  </blockquote>

  {#if takeaway}
    <p class="mt-4 text-sm leading-relaxed text-[#D7C3B8]">{takeaway}</p>
  {/if}
</article>