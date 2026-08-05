/**
 * Lazy loading utilities for routes and components
 * Enables code splitting and on-demand loading of features
 */

import React, { lazy, Suspense, ComponentType, ReactNode } from 'react';
import { Spinner } from '@/components/ui/spinner';

/**
 * Create a lazy-loaded component with loading fallback
 */
export function lazyComponent<P extends object>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  displayName?: string
): ComponentType<P> {
  const Component = lazy(importFunc);
  
  if (displayName) {
    (Component as any).displayName = displayName;
  }
  
  return Component;
}

/**
 * Suspense boundary wrapper for lazy components
 */
export function withSuspense<P extends object>(
  Component: ComponentType<P>,
  fallback?: ReactNode
) {
  const Fallback = () => fallback || React.createElement('div', { className: 'flex items-center justify-center min-h-screen' }, React.createElement(Spinner, { className: 'w-8 h-8' }));
  return (props: P) => 
    React.createElement(
      Suspense,
      { fallback: React.createElement(Fallback) },
      React.createElement(Component, props)
    )
  ;
}

/**
 * Intersection Observer based lazy loading for images
 */
export function useImageLazyLoad(ref: React.RefObject<HTMLImageElement>) {
  React.useEffect(() => {
    if (!ref.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              observer.unobserve(img);
            }
          }
        });
      },
      { rootMargin: '50px' }
    );
    
    observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [ref]);
}

/**
 * Lazy load component on visibility
 */
export function useLazyLoad<T extends HTMLElement>(
  callback: () => void,
  options?: IntersectionObserverInit
) {
  const ref = React.useRef<T>(null);
  const [isVisible, setIsVisible] = React.useState(false);
  
  React.useEffect(() => {
    if (!ref.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            callback();
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '100px', ...options }
    );
    
    observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [callback, isVisible, options]);
  
  return { ref, isVisible };
}

/**
 * Preload a component for faster loading
 */
export function preloadComponent(
  importFunc: () => Promise<{ default: ComponentType<any> }>
) {
  importFunc();
}

/**
 * Prefetch data for a route
 */
export function prefetchRouteData(
  importFunc: () => Promise<any>
) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => importFunc());
  } else {
    setTimeout(() => importFunc(), 2000);
  }
}
