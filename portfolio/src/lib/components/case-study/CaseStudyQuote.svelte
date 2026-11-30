<script lang="ts">
  let {
    quote,
    source = 'MyRepChat advisor'
  }: { quote: string; source?: string } = $props();
</script>

<blockquote class="my-6 max-w-2xl border-l-2 border-[#C4CBAF]/50 pl-5">
  <p class="text-lg leading-relaxed text-[#F5F3ED]">“{quote}”</p>
  <footer class="mt-2 text-sm italic text-[#D7C3B8]">{source}</footer>
</blockquote>