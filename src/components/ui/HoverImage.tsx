// "use client";

// import Image from "next/image";
// import { useState } from "react";

// type Props = {
//   src: string;
//   label: string;
//   large?: boolean;
// };

// export default function HoverImage({ src, label, large }: Props) {
//   const [hover, setHover] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       className={`relative cursor-pointer ${
//         large ? "h-[90vh]" : "h-[70vh]"
//       }`}
//     >
//       <Image
//         src={src}
//         alt={label}
//         fill
//         className="object-cover"
//       />

//       {/* Dark overlay */}
//       <div
//         className={`absolute inset-0 bg-black transition-opacity duration-300 ${
//           hover ? "opacity-40" : "opacity-0"
//         }`}
//       />

//       {/* Hover text */}
//       <div
//         className={`absolute inset-0 flex items-center justify-center text-white text-sm tracking-widest transition-opacity duration-300 ${
//           hover ? "opacity-100" : "opacity-0"
//         }`}
//       >
//         {label}
//       </div>
//     </div>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useState, useRef, useEffect } from "react";

// type Props = {
//   src: string;
//   label: string;
//   large?: boolean;
// };

// export default function HoverImage({ src, label, large }: Props) {
//   const [hover, setHover] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   // Scroll reveal
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => entry.isIntersecting && setVisible(true),
//       { threshold: 0.2 }
//     );

//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       className={`relative overflow-hidden cursor-pointer
//         ${large ? "h-[85vh]" : "h-[65vh]"}
//         transition-all duration-700 ease-out
//         ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
//       `}
//     >
//       <Image src={src} alt={label} fill className="object-cover" />

//       {/* Light overlay */}
//       <div
//         className={`absolute inset-0 bg-black transition-opacity duration-300
//           ${hover ? "opacity-20" : "opacity-0"}
//         `}
//       />

//       {/* Hover text */}
//       <div
//         className={`absolute inset-0 flex items-center justify-center
//           text-white text-xs tracking-widest
//           transition-opacity duration-300
//           ${hover ? "opacity-100" : "opacity-0"}
//         `}
//       >
//         {label}
//       </div>
//     </div>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useState } from "react";

// type Props = {
//   src: string;
//   label: string;
// };

// export default function HoverImage({ src, label }: Props) {
//   const [hover, setHover] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       className="relative h-screen cursor-pointer overflow-hidden"
//     >
//       {/* Image */}
//       <Image
//         src={src}
//         alt={label}
//         fill
//         className="object-cover"
//       />

//       {/* Very light darken overlay */}
//       <div
//         className={`absolute inset-0 bg-black transition-opacity duration-300 ${
//           hover ? "opacity-15" : "opacity-0"
//         }`}
//       />

//       {/* Bottom-left hover text */}
//       <div
//         className={`absolute bottom-16 left-16 text-white text-xs tracking-widest
//           transition-opacity duration-300
//           ${hover ? "opacity-100" : "opacity-0"}
//         `}
//       >
//         {label}
//       </div>
//     </div>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useState } from "react";

// type Props = {
//   src: string;
//   label: string;
// };

// export default function HoverImage({ src, label }: Props) {
//   const [hover, setHover] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       className="relative h-screen cursor-pointer overflow-hidden"
//     >
//       <Image
//         src={src}
//         alt={label}
//         fill
//         className="object-cover"
//       />

//       {/* LIGHT overlay */}
//       <div
//         className={`absolute inset-0 bg-black transition-opacity duration-300 ${
//           hover ? "opacity-20" : "opacity-0"
//         }`}
//       />

//       {/* Bottom-left text */}
//       <div
//         className={`absolute bottom-12 left-12 text-white text-xs tracking-widest
//           transition-opacity duration-300 ${
//             hover ? "opacity-100" : "opacity-0"
//           }`}
//       >
//         {label}
//       </div>
//     </div>
//   );
// }







// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// type Props = {
//   src: string;
//   label: string;
// };

// export default function HoverImage({ src, label }: Props) {
//   const [hover, setHover] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => entry.isIntersecting && setVisible(true),
//       { threshold: 0.15 }
//     );

//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       className={`relative h-screen overflow-hidden cursor-pointer
//         transition-all duration-700 ease-out
//         ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
//       `}
//     >
//       <Image src={src} alt={label} fill className="object-cover" />

//       {/* light overlay */}
//       <div
//         className={`absolute inset-0 bg-black transition-opacity duration-300 ${
//           hover ? "opacity-20" : "opacity-0"
//         }`}
//       />

//       {/* hover label */}
//       <div
//         className={`absolute bottom-12 left-12 text-white text-xs tracking-widest
//           transition-opacity duration-300
//           ${hover ? "opacity-100" : "opacity-0"}
//         `}
//       >
//         {label}
//       </div>
//     </div>
//   );
// }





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
