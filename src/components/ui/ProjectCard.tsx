// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";

// const FRAME_COLORS = [
//   "#2f49d1", // blue
//   "#6b7b3a", // olive
//   "#8b3e2f", // brown
// ];

// export default function ProjectCard({
//   src,
//   title,
//   index,
// }: {
//   src: string;
//   title: string;
//   index: number;
// }) {
//   const frameColor = FRAME_COLORS[index % FRAME_COLORS.length];

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-80px" }}
//       transition={{ duration: 0.6, ease: "easeOut" }}
//       className="group relative"
//     >
//       {/* FRAME */}
//       <div
//         className="absolute inset-[-10px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//         style={{ backgroundColor: frameColor }}
//       />

//       {/* IMAGE */}
//       <div className="relative z-10 overflow-hidden bg-[#f6f1ec]">
//         <Image
//           src={src}
//           alt={title}
//           width={800}
//           height={1000}
//           className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
//         />
//       </div>

//       {/* TITLE */}
//       <p className="mt-4 text-center text-[11px] tracking-widest text-[#7a6f66]">
//         {title}
//       </p>
//     </motion.div>
//   );
// }





// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";

// type Props = {
//   src: string;
//   title: string;
//   frameColor: string;
// };

// export default function ProjectCard({ src, title, frameColor }: Props) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-120px" }}
//       transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
//       className="group"
//     >
//       {/* IMAGE + FRAME */}
//       <div className="relative">
//         {/* FRAME (OUTSIDE IMAGE) */}
//         <div
//           className="absolute inset-[-14px] opacity-0 
//                      transition-opacity duration-[600ms]
//                      ease-[cubic-bezier(0.4,0,0.2,1)]
//                      group-hover:opacity-100"
//           style={{ backgroundColor: frameColor }}
//         />

//         {/* IMAGE */}
//         <div className="relative z-10 overflow-hidden bg-[#f6f1eb]">
//           <Image
//             src={src}
//             alt={title}
//             width={800}
//             height={600}
//             className="w-full h-auto object-cover
//                        transition-transform duration-[600ms]
//                        ease-[cubic-bezier(0.4,0,0.2,1)]
//                        group-hover:scale-[1.02]"
//           />
//         </div>
//       </div>

//       {/* CAPTION */}
//       <p className="mt-4 text-center text-[11px] tracking-widest text-[#7a5a48]">
//         {title}
//       </p>
//     </motion.div>
//   );
// }




"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

type Props = {
  src: string;
  title: string;
  slug: string;
  frameColor: string;
};

export default function ProjectCard({
  src,
  title,
  slug,
  frameColor,
}: Props) {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="group cursor-pointer"
      onClick={() => router.push(`/projects/${slug}`)}
    >
      {/* IMAGE + FRAME */}
      <div className="relative">
        {/* FRAME (OUTSIDE IMAGE – DOES NOT HIDE CAPTION) */}
        <div
          className="absolute inset-[-14px] opacity-0
                     transition-opacity duration-[700ms]
                     ease-[cubic-bezier(0.4,0,0.2,1)]
                     group-hover:opacity-100"
          style={{ backgroundColor: frameColor }}
        />

        {/* IMAGE */}
        <div className="relative z-10 overflow-hidden bg-[#f6f1eb]">
          <Image
            src={src}
            alt={title}
            width={800}
            height={600}
            className="w-full h-auto object-cover
                       transition-transform duration-[600ms]
                       ease-[cubic-bezier(0.4,0,0.2,1)]
                       group-hover:scale-[1.02]"
          />
        </div>
      </div>

      {/* CAPTION */}
      <p className="mt-4 text-center text-[11px] tracking-widest text-[#7a5a48]">
        {title}
      </p>
    </motion.div>
  );
}
