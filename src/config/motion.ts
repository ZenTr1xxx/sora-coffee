export interface MotionFlags {
  enableLiquidGlass: boolean;
  enableTicker: boolean;
  enableStickyChapters: boolean;
  enableWordReveal: boolean;
  enableBlueSheetMotion: boolean;
}

/**
 * Toggle any signature visual or motion effect in one line.
 * Set any flag to false to fall back to a calm static presentation.
 */
export const MOTION_FLAGS: MotionFlags = {
  enableLiquidGlass: true,
  enableTicker: true,
  enableStickyChapters: true,
  enableWordReveal: true,
  enableBlueSheetMotion: true,
};

export const EASE_OUT_IOS = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_LAYOUT = {
  duration: 0.5,
  ease: EASE_OUT_IOS,
} as const;

export const TRANSITION_HOVER = {
  duration: 0.3,
  ease: EASE_OUT_IOS,
} as const;
