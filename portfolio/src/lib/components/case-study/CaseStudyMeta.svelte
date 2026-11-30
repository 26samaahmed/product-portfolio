<script lang="ts">
  let { items }: { items: { label: string; value: string }[] } = $props();
</script>

<dl
  class="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3"
>
  {#each items as item}
    <div>
      <dt class="text-sm italic text-[#D7C3B8]">{item.label}</dt>
      <dd class="mt-1 text-base text-[#E7E1DA]">{item.value}</dd>
    </div>
  {/each}
</dl>