// Public values: a Sanity project ID and dataset are not secrets.
// Tokens would be, and this site doesn't need one (the dataset is public read).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2025-12-01';
export const sanityReady = Boolean(projectId);
