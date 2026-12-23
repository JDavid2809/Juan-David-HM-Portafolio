"use client";

import { useEffect, useState, type RefObject } from "react";

interface UseInViewportOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useInViewport<T extends Element>(
  ref: RefObject<T | null>,
  { threshold = 0.01, rootMargin = "120px" }: UseInViewportOptions = {}
): boolean {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin]);

  return isVisible;
}
