import { useEffect, useState } from "react";

export const DESKTOP_BREAKPOINT = 1024;
export const DESKTOP_VISIBLE_COUNT = 2;
export const MOBILE_VISIBLE_COUNT = 1;

export function useVisibleSlides() {
  const mediaQuery = `(min-width: ${DESKTOP_BREAKPOINT}px)`;

  const getValue = () =>
    typeof window !== "undefined" && window.matchMedia(mediaQuery).matches
      ? DESKTOP_VISIBLE_COUNT
      : MOBILE_VISIBLE_COUNT;

  const [visibleCount, setVisibleCount] = useState(getValue);

  useEffect(() => {
    const media = window.matchMedia(mediaQuery);

    function handleChange(event) {
      setVisibleCount(
        event.matches ? DESKTOP_VISIBLE_COUNT : MOBILE_VISIBLE_COUNT,
      );
    }

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, [mediaQuery]);

  return visibleCount;
}
