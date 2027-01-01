<script lang="ts">
  import { page } from '$app/state';

  let { dark = false } = $props();

  const links = [
    { name: 'work', href: '/work' },
    { name: 'about', href: '/about-me' },
    { name: 'gallery', href: '/gallery' },
  ];

  const socials = [
    {
      name: 'Spotify',
      url: 'https://open.spotify.com/user/31ctofzgoost2ub5nsufbyuprlwu?si=c710841ff20243b4',
    },
    {
      name: 'Letterboxd',
      url: 'https://boxd.it/iTNx7',
    },
  ];
</script>

<header
  class="flex w-full flex-wrap items-center justify-between gap-y-3 px-4 py-4"
>
  <div class="flex items-center gap-8">
    <!-- Home / Moon -->
    <a
      href="/"
      aria-label="Sama Ahmed home"
      class="group inline-flex items-center justify-center transition-colors duration-300
        {dark
        ? 'text-[#F5F3ED] hover:text-[#C4CBAF]'
        : 'text-[#292B27] hover:text-[#35483A]'}"
    >
      <span
        class="inline-block text-4xl transition-transform duration-300 ease-out group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transform-none"
        aria-hidden="true"
      >
        ⏾
      </span>
    </a>

    <!-- Page links -->
    <nav class="flex items-center gap-6" aria-label="Main">
      {#each links as link}
        {@const active = page.url.pathname.startsWith(link.href)}
        <a
          href={link.href}
          aria-current={active ? 'page' : undefined}
          class="group relative pb-1 text-lg transition-colors duration-300
            {dark
            ? active
              ? 'text-[#C4CBAF]'
              : 'text-[#D4C0AD] hover:text-[#F5F3ED]'
            : active
              ? 'text-[#35483A]'
              : 'text-[#77786F] hover:text-[#35483A]'}"
        >
          {link.name}
          <span
            class="absolute -bottom-1 left-0 h-[1.5px] w-full origin-left transition-transform duration-500 ease-out
              {dark ? 'bg-[#C4CBAF]' : 'bg-[#35483A]'}
              {active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}"
          ></span>
        </a>
      {/each}
    </nav>
  </div>

  <!-- Social icons -->
  <nav class="flex items-center gap-6" aria-label="Social links">
    {#each socials as social}
      <a
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.name}
        title={social.name}
        class="group inline-flex items-center justify-center p-1 transition-all duration-200
          {dark
          ? 'text-[#F5F3ED] hover:text-[#C4CBAF]'
          : 'text-[#725747] hover:text-[#35483A]'}"
      >
        {#if social.name === 'Spotify'}
          <!-- Spotify logo -->
          <svg
            viewBox="0 0 24 24"
            class="h-8 w-8 transition-transform duration-200 group-hover:scale-110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="11" fill="currentColor" />
            <path
              d="M5.5 9.2C10.1 7.8 15.4 8.5 19 10.8"
              stroke={dark ? '#48232C' : '#F5F3ED'}
              stroke-width="1.7"
              stroke-linecap="round"
            />
            <path
              d="M6.4 12.4C10.4 11.2 14.8 11.9 17.8 13.8"
              stroke={dark ? '#48232C' : '#F5F3ED'}
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <path
              d="M7.3 15.3C10.7 14.3 14 14.9 16.5 16.5"
              stroke={dark ? '#48232C' : '#F5F3ED'}
              stroke-width="1.4"
              stroke-linecap="round"
            />
          </svg>
        {:else}
          <!-- Letterboxd logo -->
          <svg
            viewBox="0 0 24 24"
            class="h-8 w-8 transition-transform duration-200 group-hover:scale-110"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M8.224 14.352a4.45 4.45 0 0 1-3.775 2.092C1.992 16.444 0 14.454 0 12s1.992-4.444 4.45-4.444c1.592 0 2.988.836 3.774 2.092-.427.682-.673 1.488-.673 2.352s.246 1.67.673 2.352M15.101 12c0-.864.247-1.67.674-2.352-.786-1.256-2.183-2.092-3.775-2.092s-2.989.836-3.775 2.092c.427.682.674 1.488.674 2.352s-.247 1.67-.674 2.352c.786 1.256 2.183 2.092 3.775 2.092s2.989-.836 3.775-2.092A4.4 4.4 0 0 1 15.1 12zm4.45-4.444a4.45 4.45 0 0 0-3.775 2.092c.427.682.673 1.488.673 2.352s-.246 1.67-.673 2.352a4.45 4.45 0 0 0 3.775 2.092C22.008 16.444 24 14.454 24 12s-1.992-4.444-4.45-4.444z"
            />
          </svg>
        {/if}
      </a>
    {/each}
  </nav>
</header>
