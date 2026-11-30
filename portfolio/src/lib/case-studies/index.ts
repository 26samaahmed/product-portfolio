import type { Component } from 'svelte';

import LplFinancialIntern from './LplFinancialIntern.svelte';

/**
 * Maps a project slug (from $lib/data/projects) to its case study body.
 * To add another: create a component in this folder and register it here.
 */
export const caseStudies: Record<string, Component> = {
  'lpl-financial-intern': LplFinancialIntern
};