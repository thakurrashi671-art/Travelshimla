/**
 * Animation utilities for smooth transitions and effects
 * Provides reusable animation classes and utilities for the application
 */

export const animationClasses = {
  // Fade animations
  fadeIn: 'animate-fade-in',
  fadeOut: 'animate-fade-out',
  fadeInUp: 'animate-fade-in-up',
  fadeInDown: 'animate-fade-in-down',
  fadeInLeft: 'animate-fade-in-left',
  fadeInRight: 'animate-fade-in-right',

  // Scale animations
  scaleIn: 'animate-scale-in',
  scaleUp: 'animate-scale-up',
  scaleDown: 'animate-scale-down',

  // Slide animations
  slideInUp: 'animate-slide-in-up',
  slideInDown: 'animate-slide-in-down',
  slideInLeft: 'animate-slide-in-left',
  slideInRight: 'animate-slide-in-right',

  // Bounce animations
  bounce: 'animate-bounce',
  bounceIn: 'animate-bounce-in',

  // Pulse animations
  pulse: 'animate-pulse',
  shimmer: 'animate-shimmer',
};

export const animationDelays = {
  none: 'animation-delay-0',
  sm: 'animation-delay-100',
  md: 'animation-delay-200',
  lg: 'animation-delay-300',
  xl: 'animation-delay-500',
};

export const animationDurations = {
  fast: 'duration-200',
  normal: 'duration-300',
  slow: 'duration-500',
  slower: 'duration-700',
  slowest: 'duration-1000',
};

/**
 * Generate staggered animation classes for list items
 */
export function getStaggeredAnimationClass(index: number, baseClass: string = 'animate-fade-in-up'): string {
  const delayMs = index * 100;
  return `${baseClass} [animation-delay:${delayMs}ms]`;
}

/**
 * Get animation class with custom delay
 */
export function getAnimationWithDelay(animationClass: string, delayMs: number): string {
  return `${animationClass} [animation-delay:${delayMs}ms]`;
}
