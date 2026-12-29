<script lang="ts">
  import type { Project } from '$lib/types';

  export let projects: Project[] = [];
  export let dark = false;
  export let onSelect: (project: Project) => void = () => {};
</script>

<!-- Hovering the list gently dims the other rows so the one you're on stands out -->
<div class="group/list -my-3.5">
  {#each projects as project, index}
    <div
      class="group relative grid gap-3 py-3.5 transition-opacity duration-300 md:grid-cols-[24rem_1fr] md:gap-10 motion-reduce:transition-none group-hover/list:opacity-50 hover:!opacity-100"
    >
      <!-- Left: number, title, role + dates -->
      <div class="flex gap-4">
        <span
          class="w-6 shrink-0 pt-2 text-sm {dark
            ? 'text-[#D4C0AD]'
            : 'text-[#725747]'}"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div>
          <!-- The ::after stretches this button over the whole row, so the
               entire row is clickable while the title stays the focus target -->
          <button
            type="button"
            on:click={() => onSelect(project)}
            aria-haspopup="dialog"
            class="cursor-pointer text-left text-2xl underline decoration-[#C4CBAF]/30 decoration-1 underline-offset-[6px] transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:decoration-[#C4CBAF]
              {dark
              ? 'text-[#F5F3ED] group-hover:text-[#C4CBAF]'
              : 'text-[#292B27] group-hover:text-[#35483A]'}"
          >
            {project.title}
          </button>

          <div
            class="mt-2 flex flex-wrap items-center gap-x-3 text-sm
              {dark ? 'text-[#D4C0AD]' : 'text-[#725747]'}"
          >
            <span>{project.role}</span>
            <span aria-hidden="true">•</span>
            <span>{project.duration}</span>
          </div>
        </div>
      </div>

      <!-- Right: description -->
      <p
        class="leading-relaxed md:pt-1.5
          {dark ? 'text-[#E9E3DA]' : 'text-[#4F504A]'}"
      >
        {project.preview}
      </p>
    </div>
  {/each}
</div>
