import { useEffect, useState } from 'react';

interface UseScrollSpyOptions {
  rootMargin?: string;
}

/**
 * Theo dõi section nào đang hiện trong viewport bằng IntersectionObserver,
 * dùng để highlight active tab trong một sticky nav (ProfileSectionNav).
 */
export function useScrollSpy(
  sectionIds: string[],
  { rootMargin = '-96px 0px -60% 0px' }: UseScrollSpyOptions = {}
): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const topMost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActiveId(topMost.target.id);
        }
      },
      { rootMargin, threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootMargin]);

  return activeId;
}