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
      class="group relative grid gap-3 py-3.5 transition-opacity duration-300 md:grid-cols-[22rem_1fr] md:gap-10 motion-reduce:transition-none group-hover/list:opacity-50 hover:!opacity-100"
    >
      <!-- Left: number, title, role + duration -->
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
            class="inline-flex w-fit items-center gap-3 text-left text-2xl transition-colors duration-200 after:absolute after:inset-0 after:content-['']
              {dark
              ? 'text-[#F5F3ED] group-hover:text-[#C4CBAF]'
              : 'text-[#292B27] group-hover:text-[#35483A]'}"
          >
            <span
              class="transition-transform duration-200 group-hover:translate-x-1"
            >
              {project.title}
            </span>

            <span
              class="text-sm italic opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 [@media(hover:none)]:opacity-60
              {dark ? 'text-[#D4C0AD]' : 'text-[#783D46]'}"
              aria-hidden="true"
            >
              view
            </span>
          </button>

          <div
            class="mt-2 flex flex-wrap items-center gap-x-3 text-sm
              {dark ? 'text-[#D4C0AD]' : 'text-[#725747]'}"
          >
            <span>{project.role}</span>
            <span aria-hidden="true">•</span>
            <span class="inline-flex items-center gap-1.5">
              {#if project.duration === 'Present'}
                <span
                  class="h-1.5 w-1.5 rounded-full {dark
                    ? 'bg-[#C4CBAF]'
                    : 'bg-[#35483A]'}"
                  aria-hidden="true"
                ></span>
              {/if}
              {project.duration}
            </span>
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
