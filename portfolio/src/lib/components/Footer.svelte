<script lang="ts">
  import Resume from '$lib/assets/Sama_Ahmed_Resume.pdf';

  export let dark = false;

  const paths = [
    {
      name: 'Resume',
      link: Resume,
      external: true,
    },
    {
      name: 'Gallery',
      link: '/gallery',
      external: false,
    },
    {
      name: 'Email',
      link: 'mailto:ssama5336@gmail.com',
      external: false,
    },
    {
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/sama-ahmedd/',
      external: true,
    },
    {
      name: 'GitHub',
      link: 'https://github.com/26samaahmed',
      external: true,
    },
  ];

  $: linkClasses = dark
    ? `
        tracking-wide text-xs sm:text-sm inline-block relative
        text-[#D4C0AD] hover:text-[#F5F3ED] transition-colors
        after:content-[''] after:absolute after:w-full after:h-0.5
        after:bottom-0 after:left-0 after:scale-x-0
        after:origin-bottom-right after:transition-transform
        after:duration-[350ms] after:ease-out after:bg-[#C4CBAF]
        hover:after:scale-x-100 hover:after:origin-bottom-left
      `
    : `
        tracking-wide text-xs sm:text-sm inline-block relative
        text-[#77786F] hover:text-[#35483A] transition-colors
        after:content-[''] after:absolute after:w-full after:h-0.5
        after:bottom-0 after:left-0 after:scale-x-0
        after:origin-bottom-right after:transition-transform
        after:duration-[350ms] after:ease-out after:bg-[#35483A]
        hover:after:scale-x-100 hover:after:origin-bottom-left
      `;
</script>

<!-- One divider, then a single row: copyright left, links right -->
<footer class="mx-auto w-full max-w-5xl">
  <div class="h-px {dark ? 'bg-[#F5F3ED]/15' : 'bg-[#DEDDD4]'}"></div>

  <div
    class="flex flex-col items-center gap-5 py-6 md:flex-row md:justify-between"
  >
    <p class="text-sm {dark ? 'text-[#D4C0AD]' : 'text-[#77786F]'}">
      © 2026 Sama Ahmed ☁︎
    </p>

    <nav
      class="flex flex-wrap justify-center gap-x-8 gap-y-3"
      aria-label="Footer links"
    >
      {#each paths as path}
        <a
          href={path.link}
          class={linkClasses}
          target={path.external ? '_blank' : undefined}
          rel={path.external ? 'noreferrer' : undefined}
        >
          {path.name}
        </a>
      {/each}
    </nav>
  </div>
</footer>
