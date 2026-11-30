<script lang="ts">
  import CaseStudySection from '$lib/components/case-study/CaseStudySection.svelte';
  import CaseStudyMeta from '$lib/components/case-study/CaseStudyMeta.svelte';
  import CaseStudyFigure from '$lib/components/case-study/CaseStudyFigure.svelte';
  import CaseStudyCallout from '$lib/components/case-study/CaseStudyCallout.svelte';
  import CaseStudySteps from '$lib/components/case-study/CaseStudySteps.svelte';
  import CaseStudyInsight from '$lib/components/case-study/CaseStudyInsight.svelte';

  // Role and duration already show in the page header, so this is the rest.
  const meta = [
    { label: 'team', value: 'Experience Design & Advisor Feedback' },
    { label: 'methods', value: 'Feedback synthesis, heuristic evaluation' },
    { label: 'tools', value: 'Medallia, Excel' }
  ];

  const steps = [
    { title: 'Filter', detail: 'Narrow the data to the relevant advisor feedback in Medallia' },
    { title: 'Export', detail: 'Pull the filtered data out into Excel' },
    {
      title: 'Gather every source',
      detail: 'NPS, transition feedback, advisor-entered feedback, social media'
    },
    { title: 'Load the template', detail: 'Move raw verbatims into my analysis template' },
    { title: 'Categorize', detail: 'Refine the taxonomy with the team as patterns emerge' }
  ];
</script>

<CaseStudyMeta items={meta} />

<!-- AT A GLANCE: the part a skimmer should be able to stop at. -->
<div class="mt-10">
  <CaseStudyCallout label="at a glance">
    <div class="grid gap-6 md:grid-cols-3 md:gap-8">
      <div>
        <p class="text-sm italic text-[#D7C3B8]">the problem</p>
        <p class="mt-2">
          Advisors saw MyRepChat as outdated, and the team had no clear picture
          of what to fix first.
        </p>
      </div>
      <div>
        <p class="text-sm italic text-[#D7C3B8]">what I did</p>
        <p class="mt-2">
          Turned two years of scattered advisor feedback into a structured
          analysis, and paired it with a heuristic evaluation of the product.
        </p>
      </div>
      <div>
        <p class="text-sm italic text-[#D7C3B8]">what changed</p>
        <p class="mt-2">
          MyRepChat feedback became part of the Advisor Hub Dashboard, giving
          the organization ongoing visibility instead of a one-time report.
        </p>
      </div>
    </div>
  </CaseStudyCallout>
</div>

<!-- HERO VISUAL: swap in your strongest redacted slide or taxonomy view. -->
<div class="mt-6">
  <CaseStudyFigure
    caption="[Hero: redacted taxonomy view or a key recommendations slide]"
  />
</div>

<CaseStudySection heading="Advisors felt MyRepChat had fallen behind" id="problem">
  <p>
    MyRepChat is a free text-based platform that lets financial advisors
    communicate with clients securely, with compliance recordkeeping built in. It
    launched in 2019 and is available on desktop web and mobile.
  </p>
  <p>
    Six years later, advisors expected something more modern and intuitive, in
    line with the other tools they use. Feedback was piling up across several
    sources, but nobody had a clear view of the patterns or what to tackle first.
  </p>
  <p>[Add: why this mattered to advisors and to the business.]</p>
</CaseStudySection>

<CaseStudySection heading="My role and goals" id="role">
  <p>
    [Add: what you owned, who you worked with (use roles, not names), and any
    constraints.]
  </p>
  <ul>
    <li>Organize advisor feedback into something the team could act on</li>
    <li>Evaluate the product against established usability principles</li>
    <li>Recommend improvements that combine both</li>
  </ul>
</CaseStudySection>

<CaseStudySection heading="Two lenses, each checking the other" id="approach">
  <p>
    I looked at what advisors say (feedback) and what the product does (heuristic
    evaluation). Feedback shows where people hurt, and the heuristics help explain
    why.
  </p>
  <p>[Add: why these methods over alternatives.]</p>
</CaseStudySection>

<CaseStudySection heading="From raw comments to a shared taxonomy" id="process">
  <p>
    [Add: how the taxonomy changed over time and how you aligned it with
    categories used across other product areas.]
  </p>

  {#snippet wide()}
    <div class="space-y-10">
      <CaseStudySteps items={steps} />
      <CaseStudyFigure
        caption="[Redacted view of the analysis template or taxonomy]"
      />
    </div>
  {/snippet}
</CaseStudySection>

<CaseStudySection heading="What advisors kept telling us" id="insights">
  <p>
    [Add: one or two sentences on the overall pattern across the feedback.]
  </p>

  {#snippet wide()}
    <div class="grid gap-6 md:grid-cols-2">
      <CaseStudyInsight
        title="[Theme 1: one-sentence claim]"
        quote="[Advisor verbatim]"
        takeaway="[What it meant for the product]"
      />
      <CaseStudyInsight
        title="[Theme 2: one-sentence claim]"
        quote="[Advisor verbatim]"
        takeaway="[What it meant for the product]"
      />
      <CaseStudyInsight
        title="[Theme 3: one-sentence claim]"
        quote="[Advisor verbatim]"
        takeaway="[What it meant for the product]"
      />
      <CaseStudyInsight
        title="[Theme 4: one-sentence claim]"
        quote="[Advisor verbatim]"
        takeaway="[What it meant for the product]"
      />
    </div>
  {/snippet}
</CaseStudySection>

<CaseStudySection heading="Where the feedback and the heuristics agreed" id="heuristics">
  <p>
    I assessed the interface against Nielsen's 10 usability heuristics, rated
    severity, and cross-checked the results against the feedback themes.
  </p>

  {#snippet wide()}
    <div class="grid items-start gap-6 md:grid-cols-2">
      <CaseStudyFigure
        caption="[Annotated, anonymized screen showing a usability issue]"
      />
      <CaseStudyCallout label="where both lenses agreed">
        <p>[What advisors said about this part of the product.]</p>
        <p>[Which heuristic it violated, and how it affects advisors.]</p>
      </CaseStudyCallout>
    </div>
  {/snippet}
</CaseStudySection>

<CaseStudySection heading="From findings to recommendations" id="recommendations">
  <p>
    [Add: what you recommended, grouped by theme, and how you thought about
    priority.]
  </p>

  {#snippet wide()}
    <CaseStudyFigure
      caption="[Slide from the recommendations deck, or a simple impact vs. effort view]"
    />
  {/snippet}
</CaseStudySection>

<CaseStudySection heading="Feedback gained a place on the Advisor Hub Dashboard" id="impact">
  <p>[Add: anything else you can share about how the work was used.]</p>

  {#snippet wide()}
    <CaseStudyCallout label="what changed" large>
      <p>
        The analysis led to MyRepChat feedback being added to the Advisor Hub
        Dashboard, which turned a one-time report into ongoing visibility for the
        organization.
      </p>
      <p class="text-base text-[#E7E1DA] md:text-lg">
        I presented the findings to the Product and MyRepChat teams, who took the
        recommendations into review and prioritization.
      </p>
    </CaseStudyCallout>
  {/snippet}
</CaseStudySection>

<CaseStudySection heading="What I'd do differently" id="reflection">
  <p>
    [Add: what you learned and what you'd change, for example validating
    findings with advisor interviews.]
  </p>
</CaseStudySection>