import { defineConfig } from 'astro/config';

// trailingSlash: 'always' = adresy vždy končia lomkou (/mapa/), rovnako lokálne aj na serveri.
export default defineConfig({ trailingSlash: 'always' });
