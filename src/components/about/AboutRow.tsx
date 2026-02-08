// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// type AboutRowProps = {
//   leftType: "text" | "image";
//   rightType: "text" | "image";
//   leftContent?: React.ReactNode;
//   rightContent?: React.ReactNode;
//   imageSrc?: string;
//   bgLeft: string;
//   bgRight: string;
// };

// export default function AboutRow({
//   leftType,
//   rightType,
//   leftContent,
//   rightContent,
//   imageSrc,
//   bgLeft,
//   bgRight,
// }: AboutRowProps) {
//   const ref = useRef<HTMLDivElement>(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       ([entry]) => entry.isIntersecting && setVisible(true),
//       { threshold: 0.25 }
//     );
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, []);

//   const motion =
//     visible
//       ? "opacity-100 translate-y-0"
//       : "opacity-0 translate-y-6";

//   return (
//     <section
//       ref={ref}
//       className="grid grid-cols-2 min-h-screen"
//     >
//       {/* LEFT */}
//       <div
//         className={`${bgLeft} px-16 py-24 flex items-center transition-all duration-700 ease-out ${motion}`}
//       >
//         {leftType === "text" ? (
//           <div className="max-w-xl text-sm leading-relaxed">
//             {leftContent}
//           </div>
//         ) : (
//           <div className="w-full flex justify-center">
//             <div className="bg-[#f2eee8] p-12">
//               <div className="relative w-[420px] h-[560px]">
//                 <Image
//                   src={imageSrc!}
//                   alt=""
//                   fill
//                   className="object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* RIGHT */}
//       <div
//         className={`${bgRight} px-16 py-24 flex items-center transition-all duration-700 ease-out ${motion}`}
//       >
//         {rightType === "text" ? (
//           <div className="max-w-xl text-sm leading-relaxed">
//             {rightContent}
//           </div>
//         ) : (
//           <div className="w-full flex justify-center">
//             <div className="bg-[#f2eee8] p-12">
//               <div className="relative w-[420px] h-[560px]">
//                 <Image
//                   src={imageSrc!}
//                   alt=""
//                   fill
//                   className="object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }



// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// type AboutRowProps = {
//   leftType: "text" | "image";
//   rightType: "text" | "image";
//   leftContent?: React.ReactNode;
//   rightContent?: React.ReactNode;
//   imageSrc?: string;
//   bgLeft: string;
//   bgRight: string;
//   fullImage?: boolean; // ✅ NEW
// };

// export default function AboutRow({
//   leftType,
//   rightType,
//   leftContent,
//   rightContent,
//   imageSrc,
//   bgLeft,
//   bgRight,
//   fullImage = false,
// }: AboutRowProps) {
//   const ref = useRef<HTMLDivElement>(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       ([entry]) => entry.isIntersecting && setVisible(true),
//       { threshold: 0.25 }
//     );
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, []);

//   const motion = visible
//     ? "opacity-100 translate-y-0"
//     : "opacity-0 translate-y-6";

//   const ImageBlock = () =>
//     fullImage ? (
//       <div className="relative w-full h-full">
//         <Image src={imageSrc!} alt="" fill className="object-cover" />
//       </div>
//     ) : (
//       <div className="w-full flex justify-center">
//         <div className="bg-[#f2eee8] p-12">
//           <div className="relative w-[420px] h-[560px]">
//             <Image src={imageSrc!} alt="" fill className="object-cover" />
//           </div>
//         </div>
//       </div>
//     );

//   return (
//     <section ref={ref} className="grid grid-cols-2 min-h-screen">
//       {/* LEFT */}
//       <div
//         className={`${bgLeft} px-16 py-24 flex items-center transition-all duration-700 ease-out ${motion}`}
//       >
//         {leftType === "text" ? (
//           <div className="max-w-xl text-sm leading-relaxed">
//             {leftContent}
//           </div>
//         ) : (
//           <ImageBlock />
//         )}
//       </div>

//       {/* RIGHT */}
//       <div
//         className={`${bgRight} px-16 py-24 flex items-center transition-all duration-700 ease-out ${motion}`}
//       >
//         {rightType === "text" ? (
//           <div className="max-w-xl text-sm leading-relaxed">
//             {rightContent}
//           </div>
//         ) : (
//           <ImageBlock />
//         )}
//       </div>
//     </section>
//   );
// }



"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type AboutRowProps = {
  leftType: "text" | "image";
  rightType: "text" | "image";
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  imageSrc?: string;
  bgLeft: string;
  bgRight: string;
  fullImage?: boolean;
};

export default function AboutRow({
  leftType,
  rightType,
  leftContent,
  rightContent,
  imageSrc,
  bgLeft,
  bgRight,
  fullImage = false,
}: AboutRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -120px 0px", // 👈 appears BEFORE reaching
      }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const motion = visible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-6";

  return (
    <section ref={ref} className="grid grid-cols-2 min-h-screen">
      {/* LEFT */}
      <div
        className={`${bgLeft} ${
          leftType === "image" && fullImage ? "" : "px-16 py-24"
        } flex items-center transition-all duration-[900ms] ease-out ${motion}`}
      >
        {leftType === "text" ? (
          <div className="max-w-xl text-sm leading-relaxed">
            {leftContent}
          </div>
        ) : (
          <div className="relative w-full h-full">
            <Image src={imageSrc!} alt="" fill className="object-cover" />
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div
        className={`${bgRight} ${
          rightType === "image" && fullImage ? "" : "px-16 py-24"
        } flex items-center transition-all duration-[900ms] ease-out ${motion}`}
      >
        {rightType === "text" ? (
          <div className="max-w-xl text-sm leading-relaxed">
            {rightContent}
          </div>
        ) : fullImage ? (
          <div className="relative w-full h-full">
            <Image src={imageSrc!} alt="" fill className="object-cover" />
          </div>
        ) : (
          <div className="w-full flex justify-center">
            <div className="bg-[#f2eee8] p-12">
              <div className="relative w-[420px] h-[560px]">
                <Image src={imageSrc!} alt="" fill className="object-cover" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
