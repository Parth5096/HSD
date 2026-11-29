/*
 * CLI config for `sanity dev` / `sanity deploy`.
 *
 * The projectId is read from the SANITY_STUDIO_PROJECT_ID env var so the same
 * config works for anyone who clones this. Set it in studio/.env (see
 * .env.example) or export it before running `sanity` commands.
 *
 * A plain object is used instead of the `defineCliConfig` helper — the helper is
 * only a typings convenience and its export path is version-dependent.
 */
export default {
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Pre-set the hosted Studio hostname so `sanity deploy` runs without prompting.
  // Studio will be reachable at https://studiohsd.sanity.studio
  studioHost: 'studiohsd',
};
