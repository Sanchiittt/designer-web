




"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  label: string;
};

export default function HoverImage({ src, label }: Props) {
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Scroll animation — VISIBLE but not jumpy
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`
        relative h-screen overflow-hidden cursor-pointer
        transition-all duration-[800ms] ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
    >
      {/* IMAGE */}
      <Image
        src={src}
        alt={label}
        fill
        className="object-cover"
      />

      {/* LIGHT DARKEN ON HOVER */}
      <div
        className={`
          absolute inset-0 bg-black
          transition-opacity duration-[400ms] ease-in-out
          ${hover ? "opacity-[0.22]" : "opacity-0"}
        `}
      />

      {/* HOVER TEXT */}
      <div
        className={`
          absolute bottom-12 left-12
          text-white text-xs tracking-widest
          transition-opacity duration-[400ms] ease-in-out
          ${hover ? "opacity-100" : "opacity-0"}
        `}
      >
        {label}
      </div>
    </div>
  );
}
