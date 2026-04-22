import { useInView } from "react-intersection-observer";

export function useRevealOnView(options = {}) {
  const { ref, inView, entry } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "-50px 0px",
    ...options,
  });

  return { ref, inView, entry };
}
