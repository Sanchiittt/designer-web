










"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

type Props = {
  src: string;
  title: string;
  href: string;
  frameColor?: string;
};

export default function ProjectCard({
  src,
  title,
  href,
  frameColor = "#7a5a48",
}: Props) {
  return (
    <Link href={href} className="block group">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="cursor-pointer"
      >
        {/* FIXED FRAME CONTAINER */}
        <div
          className="relative bg-[#f6f1eb]"
          style={{
            padding: "12px", // ✅ FIXED padding (no animation)
          }}
        >
          {/* FRAME OVERLAY (NO LAYOUT SHIFT) */}
          <div
            className="
              absolute inset-0 pointer-events-none
              opacity-0 transition-opacity duration-700 ease-out
              group-hover:opacity-100
            "
            style={{
              backgroundColor: frameColor,
            }}
          />

          {/* IMAGE */}
          <div className="relative z-10 overflow-hidden">
            <Image
              src={src}
              alt={title}
              width={800}
              height={600}
              className="
                w-full h-auto object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-[1.015]
              "
            />
          </div>
        </div>

        {/* CAPTION */}
        <p className="mt-4 text-center text-[11px] tracking-widest text-[#7a5a48] uppercase">
          {title}
        </p>
      </motion.div>
    </Link>
  );
}
