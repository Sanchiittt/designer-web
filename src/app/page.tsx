// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";

// export default function Home() {
//   const [hovered, setHovered] = useState<"studio" | "sisters" | null>(null);
//   const router = useRouter();

//   return (
//     <main className="h-screen flex overflow-hidden font-playfair">

//       {/* STUDIO ASHBY */}
//       <div
//         onMouseEnter={() => setHovered("studio")}
//         onMouseLeave={() => setHovered(null)}
//         onClick={() => router.push("/studio-ashby")}
//         className="relative w-1/2 cursor-pointer"
//       >
//         {/* Image (always there, just hidden initially) */}
//         <Image
//           src="/images/studio.jpg"
//           alt="Studio Ashby"
//           fill
//           className={`object-cover transition-opacity duration-700 ease-out
//             ${hovered === "studio" ? "opacity-100" : "opacity-0"}
//           `}
//         />

//         {/* Background Color Layer */}
//         <div
//           className={`absolute inset-0 transition-opacity duration-700 ease-out
//             ${hovered === "studio" ? "opacity-0" : "opacity-100"}
//           `}
//           style={{ backgroundColor: "#6b3f2d" }} // brown
//         />

//         {/* Text */}
//         <h1
//           className={`absolute inset-0 flex items-center justify-center text-6xl md:text-7xl tracking-wide transition-colors duration-700
//             ${hovered === "studio" ? "text-white" : "text-[#ff8a00]"}
//           `}
//         >
//           STUDIO ASHBY
//         </h1>
//       </div>

//       {/* SISTERS */}
//       <div
//         onMouseEnter={() => setHovered("sisters")}
//         onMouseLeave={() => setHovered(null)}
//         onClick={() => router.push("/sisters")}
//         className="relative w-1/2 cursor-pointer"
//       >
//         {/* Image (always visible for Sisters) */}
//         <Image
//           src="/images/sisters.jpg"
//           alt="Sisters"
//           fill
//           className="object-cover"
//         />

//         {/* Text */}
//         <h1
//           className={`absolute inset-0 flex items-center justify-center text-6xl md:text-7xl tracking-wide transition-colors duration-700
//             ${hovered === "sisters" ? "text-white" : "text-white"}
//           `}
//         >
//           SISTERS
//         </h1>
//       </div>

//     </main>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function Home() {
//   const router = useRouter();
//   const [hoverSisters, setHoverSisters] = useState(false);

//   return (
//     <main className="h-screen flex overflow-hidden font-cormorant">

//       {/* ================= STUDIO ASHBY ================= */}
//       <div
//         onClick={() => router.push("/studio-ashby")}
//         className="relative w-1/2 cursor-pointer"
//       >
//         {/* Image always visible */}
//         <Image
//           src="/images/studio.jpg"
//           alt="Studio Ashby"
//           fill
//           priority
//           className="object-cover"
//         />

//         {/* Stacked text */}
//         <div className="absolute inset-0 flex items-center justify-center">
//           <div className="text-white text-[90px] leading-[0.95] tracking-wide text-center">
//             <div>STU</div>
//             <div>DIO</div>
//             <div>ASH</div>
//             <div>BY</div>
//           </div>
//         </div>
//       </div>

//       {/* ================= SISTERS ================= */}
//       <div
//         onMouseEnter={() => setHoverSisters(true)}
//         onMouseLeave={() => setHoverSisters(false)}
//         onClick={() => router.push("/sisters")}
//         className="relative w-1/2 cursor-pointer"
//       >
//         {/* Image (hidden by default) */}
//         <Image
//           src="/images/sisters.jpg"
//           alt="Sisters"
//           fill
//           className={`object-cover transition-opacity duration-700 ease-out ${
//             hoverSisters ? "opacity-100" : "opacity-0"
//           }`}
//         />

//         {/* Background color */}
//         <div
//           className={`absolute inset-0 transition-opacity duration-700 ease-out ${
//             hoverSisters ? "opacity-0" : "opacity-100"
//           }`}
//           style={{ backgroundColor: "#b7aa1e" }}
//         />

//         {/* Top label */}
//         <div className="absolute top-12 left-12 text-xs tracking-widest font-inter text-[#2f49d1]">
//           FURNITURE & ART
//         </div>

//         {/* Logo */}
//         <div className="absolute top-10 right-12 w-24 h-24">
//           <Image
//             src="/icons/sisters-logo.svg"
//             alt="Sisters logo"
//             fill
//             className="object-contain"
//           />
//         </div>

//         {/* Bottom text */}
//         <div className="absolute bottom-16 left-12 text-[#2f49d1] text-[90px] leading-none">
//           SISTER
//         </div>
//       </div>

//     </main>
//   );
// }




"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [hovered, setHovered] = useState<"studio" | "sisters" | null>(null);

  return (
    <main className="h-screen flex overflow-hidden font-cormorant">

      {/* ================= STUDIO ASHBY ================= */}
      <div
        onMouseEnter={() => setHovered("studio")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => router.push("/studio-ashby")}
        className="relative w-1/2 cursor-pointer"
      >
        {/* Image (fades in on hover) */}
        <Image
          src="/images/studio.jpg"
          alt="Studio Ashby"
          fill
          priority
          className={`object-cover transition-opacity duration-700 ease-out ${
            hovered === "studio" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Background color */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            hovered === "studio" ? "opacity-0" : "opacity-100"
          }`}
          style={{ backgroundColor: "#6b3f2d" }}
        />

        {/* Stacked text */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div
            className={`text-[90px] leading-[0.95] tracking-wide text-center transition-colors duration-700 ${
              hovered === "studio" ? "text-white" : "text-[#ff8a00]"
            }`}
          >
            <div>STU</div>
            <div>DIO</div>
            <div>ASH</div>
            <div>BY</div>
          </div>
        </div>
      </div>

      {/* ================= SISTERS ================= */}
      <div
        onMouseEnter={() => setHovered("sisters")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => router.push("/sisters")}
        className="relative w-1/2 cursor-pointer"
      >
        {/* Image (fades in on hover) */}
        <Image
          src="/images/sisters.jpg"
          alt="Sisters"
          fill
          className={`object-cover transition-opacity duration-700 ease-out ${
            hovered === "sisters" ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Background color */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            hovered === "sisters" ? "opacity-0" : "opacity-100"
          }`}
          style={{ backgroundColor: "#b7aa1e" }}
        />

        {/* Top label */}
        <div
  className={`absolute top-12 left-12 z-10 text-xs tracking-widest font-inter text-[#2f49d1]
    transition-opacity duration-500 ease-out
    ${hovered === "sisters" ? "opacity-0" : "opacity-100"}
  `}
>
  FURNITURE & ART
</div>


        {/* Logo */}
        {/* <div className="absolute top-10 right-12 z-10 w-24 h-24">
          <Image
            src="/icons/sisters-logo.svg"
            alt="Sisters logo"
            fill
            className="object-contain"
          />
        </div> */}

        {/* Bottom text */}
        {/* <div className="absolute bottom-16 left-12 z-10 text-[#2f49d1] text-[90px] leading-none">
          SISTER
        </div> */}
        <div
            className={`absolute bottom-16 left-12 z-10  text-[90px] leading-none ${
              hovered === "sisters" ? "text-white" : "text-[#2f49d1]"
            }`}
          >SISTER</div>
      </div>

    </main>
  );
}
