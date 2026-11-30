<script lang="ts">
  /** A real sequence: numbers are earned here. Horizontal on desktop. */
  let {
    items
  }: { items: { title: string; detail?: string }[] } = $props();
</script>

<ol class="steps" style:--cols={items.length}>
  {#each items as item, i}
    <li class="step">
      <span class="num">{i + 1}</span>
      <p class="font-medium text-[#F5F3ED]">{item.title}</p>
      {#if item.detail}
        <p class="mt-1 text-[0.95rem] leading-relaxed text-[#D7C3B8]">
          {item.detail}
        </p>
      {/if}
    </li>
  {/each}
</ol>

<style>
  .steps {
    display: grid;
    gap: 1.5rem;
  }

  .step {
    position: relative;
  }

  .num {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    margin-bottom: 0.75rem;
    border: 1px solid rgba(196, 203, 175, 0.6);
    border-radius: 9999px;
    background: #4b302e;
    font-size: 0.875rem;
    line-height: 1;
    color: #c4cbaf;
  }

  @media (min-width: 768px) {
    .steps {
      grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    }

    /* connector line between the number circles */
    .step:not(:last-child)::after {
      content: '';
      position: absolute;
      top: 0.875rem;
      left: 2.25rem;
      right: -1rem;
      height: 1px;
      background: rgba(196, 203, 175, 0.35);
    }
  }
</style>