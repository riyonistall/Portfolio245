export const flags = {
  enable3D: true,
  enablePostFX: true,
  enableLenis: true,
} as const;

export type FeatureFlags = typeof flags;
