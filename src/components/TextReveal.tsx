"use client";

import type { ElementType } from "react";

interface TextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  mode?: "hero" | "scroll";
  splitBy?: "words" | "block";
}

export function TextReveal({
  text,
  as: Component = "span",
  className = "",
  mode = "scroll",
  splitBy = "words",
}: TextRevealProps) {
  const triggerClass = mode === "hero" ? "hero-text-reveal" : "scroll-text-reveal";

  if (splitBy === "block") {
    return (
      <Component className={`block overflow-hidden ${className}`}>
        <span className={`${triggerClass}-line block`}>{text}</span>
      </Component>
    );
  }

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Component className={className} aria-label={text}>
      <span aria-hidden="true" className="inline">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <span className={`${triggerClass}-word inline-block will-change-transform`}>
              {word}
            </span>
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </span>
    </Component>
  );
}
