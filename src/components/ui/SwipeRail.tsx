import { useRef, useState } from "react";
import type { ReactNode, UIEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
export function SwipeRail({
  children,
  label,
  className = "",
}: {
  children: ReactNode[];
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const update = (event: UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const left = el.getBoundingClientRect().left;
    let best = 0,
      distance = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(child.getBoundingClientRect().left - left);
      if (d < distance) {
        distance = d;
        best = i;
      }
    });
    setActive(best);
  };
  const go = (i: number) => {
    const el = ref.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child)
      el.scrollTo({
        left: child.offsetLeft - el.offsetLeft,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  };
  return (
    <div className={`rail-shell ${className}`}>
      <div
        ref={ref}
        className="swipe-rail"
        aria-label={label}
        onScroll={update}
      >
        {children}
      </div>
      <div className="rail-indicators">
        <span className="micro">
          SWIPE TO EXPLORE · {String(active + 1).padStart(2, "0")} /{" "}
          {String(children.length).padStart(2, "0")}
        </span>
        <div className="rail-dots">
          {children.map((_, i) =>
            Math.abs(i - active) < 3 ? (
              <button
                key={i}
                aria-label={`Go to card ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => go(i)}
              />
            ) : null,
          )}
        </div>
        <button
          className="icon-button"
          aria-label="Previous card"
          onClick={() => go(Math.max(0, active - 1))}
          disabled={active === 0}
        >
          <ArrowLeft size={16} />
        </button>
        <button
          className="icon-button"
          aria-label="Next card"
          onClick={() => go(Math.min(children.length - 1, active + 1))}
          disabled={active === children.length - 1}
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
