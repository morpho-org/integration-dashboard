import baseline from '@morpho-org/lint-config/oxfmt.json' with { type: 'json' };

const config = { ...baseline, ignorePatterns: ['next-env.d.ts'] };
export default config;
