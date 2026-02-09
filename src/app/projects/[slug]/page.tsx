// "use client";

// import { notFound } from "next/navigation";
// import { projects } from "../../data/projects";
// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import ProjectGallery from "../../../components/ProjectGallery";
// import ProjectDescription from "../../../components/ProjectDescription";
// import { useRouter } from "next/navigation";

// export default function ProjectPage({ params }: { params: { slug: string } }) {
//   const router = useRouter();
//   const projectIndex = projects.findIndex(p => p.slug === params.slug);
//   const project = projects[projectIndex];

//   if (!project) notFound();

//   const nextProject =
//     projects[(projectIndex + 1) % projects.length];

//   return (
//     <main className="bg-[#f6efe8] text-[#5a3a2e]">
//       <StudioNavbar />

//       {/* IMAGE GALLERY */}
//       <ProjectGallery
//         hero={project.hero}
//         images={project.images}
//         title={project.title}
//       />

//       {/* DESCRIPTION */}
//       <ProjectDescription
//         project={project}
//         onNext={() => router.push(`/projects/${nextProject.slug}`)}
//       />

//       <Footer />
//     </main>
//   );
// }


// export const dynamic = "force-dynamic";

// import { notFound } from "next/navigation";
// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import Image from "next/image";
// import { projects } from "../../data/projects";

// type PageProps = {
//   params: {
//     slug: string;
//   };
// };

// export default async function ProjectPage({ params }: PageProps) {
//   const { slug } = params;

//   const projectIndex = projects.findIndex(
//     (p) => p.slug === slug
//   );

//   if (projectIndex === -1) notFound();

//   const project = projects[projectIndex];
//   const nextProject =
//     projects[(projectIndex + 1) % projects.length];

//   return (
//     <main className="bg-[#f6f1eb] text-black">
//       <StudioNavbar theme="projects" />

//       {/* HERO IMAGE */}
//       <section className="pt-40 px-12">
//         <Image
//           src={project.hero}
//           alt={project.title}
//           width={1600}
//           height={900}
//           className="w-full h-auto object-cover"
//           priority
//         />
//       </section>

//       {/* IMAGE GRID */}
//       <section className="px-12 mt-24 space-y-20">
//         {/* Row 1 – full */}
//         <ImageRowFull src={project.images[0]} />

//         {/* Row 2 – two */}
//         <ImageRowTwo
//           left={project.images[1]}
//           right={project.images[2]}
//         />

//         {/* Row 3 – full */}
//         <ImageRowFull src={project.images[3]} />

//         {/* Row 4 – two */}
//         <ImageRowTwo
//           left={project.images[4]}
//           right={project.images[5]}
//         />

//         {/* Row 5 – two */}
//         <ImageRowTwo
//           left={project.images[6]}
//           right={project.images[7]}
//         />

//         {/* Row 6 – full */}
//         <ImageRowFull src={project.images[8]} />

//         {/* Row 7 – two */}
//         <ImageRowTwo
//           left={project.images[9]}
//           right={project.images[10]}
//         />

//         {/* Row 8 – two */}
//         <ImageRowTwo
//           left={project.images[11]}
//           right={project.images[12]}
//         />
//       </section>

//       {/* DESCRIPTION */}
//       <section className="bg-[#6b3f2d] text-white px-12 py-28 mt-32">
//         <div className="grid grid-cols-3 gap-20">
//           <div className="col-span-1">
//             <h2 className="text-sm tracking-widest mb-6">
//               {project.title}
//             </h2>
//             <p className="text-sm leading-relaxed opacity-90">
//               {project.description}
//             </p>

//             <div className="mt-10 space-y-4 text-xs tracking-widest">
//               <div>
//                 <p className="opacity-60">PHOTOGRAPHER</p>
//                 <p>{project.photographer}</p>
//               </div>
//               <div>
//                 <p className="opacity-60">STYLIST</p>
//                 <p>{project.stylist}</p>
//               </div>
//             </div>
//           </div>

//           <div className="col-span-1">
//             <h3 className="text-sm tracking-widest mb-6">
//               FURNITURE
//             </h3>
//             <ul className="space-y-3 text-sm opacity-90">
//               {project.furniture.map((item) => (
//                 <li key={item}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="col-span-1 text-right text-sm tracking-widest">
//             <a
//               href={`/projects/${nextProject.slug}`}
//               className="hover:opacity-60 transition-opacity"
//             >
//               NEXT PROJECT →
//             </a>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }

// /* ---------------- COMPONENTS ---------------- */

// function ImageRowFull({ src }: { src: string }) {
//   return (
//     <Image
//       src={src}
//       alt=""
//       width={1600}
//       height={900}
//       className="w-full h-auto object-cover"
//     />
//   );
// }

// function ImageRowTwo({
//   left,
//   right,
// }: {
//   left: string;
//   right: string;
// }) {
//   return (
//     <div className="grid grid-cols-2 gap-10">
//       <Image
//         src={left}
//         alt=""
//         width={800}
//         height={600}
//         className="w-full h-auto object-cover"
//       />
//       <Image
//         src={right}
//         alt=""
//         width={800}
//         height={600}
//         className="w-full h-auto object-cover"
//       />
//     </div>
//   );
// }




// export const dynamic = "force-dynamic";

// import React from "react";
// import { notFound } from "next/navigation";
// import Image from "next/image";
// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import { projects } from "../../data/projects";

// type PageProps = {
//   params: Promise<{
//     slug: string;
//   }>;
// };

// export default function ProjectPage({ params }: PageProps) {
//   // ✅ UNWRAP PARAMS (THIS IS THE KEY FIX)
//   const { slug } = React.use(params);

//   const projectIndex = projects.findIndex(
//     (p) => p.slug === slug
//   );

//   if (projectIndex === -1) notFound();

//   const project = projects[projectIndex];
//   const nextProject =
//     projects[(projectIndex + 1) % projects.length];

//   return (
//     <main className="bg-[#f6f1eb] text-black">
//       <StudioNavbar theme="projects" />

//       {/* HERO IMAGE */}
//       <section className="pt-40">
//         <Image
//           src={project.hero}
//           alt={project.title}
//           width={2000}
//           height={1200}
//           className="w-full h-auto object-cover"
//           priority
//         />
//       </section>

//       {/* IMAGE GRID – 8 ROWS */}
//       <section className="px-12 mt-24 space-y-20">
//         <FullImage src={project.images[0]} />
//         <TwoImages a={project.images[1]} b={project.images[2]} />
//         <FullImage src={project.images[3]} />
//         <TwoImages a={project.images[4]} b={project.images[5]} />
//         <TwoImages a={project.images[6]} b={project.images[7]} />
//         <FullImage src={project.images[8]} />
//         <TwoImages a={project.images[9]} b={project.images[10]} />
//         <TwoImages a={project.images[11]} b={project.images[12]} />
//       </section>

//       {/* DESCRIPTION */}
//       <section className="bg-[#6b3f2d] text-white px-12 py-28 mt-32">
//         <div className="grid grid-cols-3 gap-20 text-sm leading-relaxed">
//           <div>
//             <h2 className="tracking-widest mb-6">
//               {project.title}
//             </h2>
//             <p className="opacity-90">
//               {project.description}
//             </p>

//             <div className="mt-10 space-y-4 text-xs tracking-widest">
//               <div>
//                 <p className="opacity-60">PHOTOGRAPHER</p>
//                 <p>{project.photographer}</p>
//               </div>
//               <div>
//                 <p className="opacity-60">STYLIST</p>
//                 <p>{project.stylist}</p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <p className="tracking-widest mb-6">FURNITURE</p>
//             <ul className="space-y-3">
//               {project.furniture.map((item) => (
//                 <li key={item}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="text-right tracking-widest">
//             <a
//               href={`/projects/${nextProject.slug}`}
//               className="hover:opacity-60 transition-opacity"
//             >
//               NEXT PROJECT →
//             </a>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }

// /* ---------------- HELPERS ---------------- */

// function FullImage({ src }: { src: string }) {
//   return (
//     <Image
//       src={src}
//       alt=""
//       width={1600}
//       height={900}
//       className="w-full h-auto object-cover"
//     />
//   );
// }

// function TwoImages({ a, b }: { a: string; b: string }) {
//   return (
//     <div className="grid grid-cols-2 gap-10">
//       <Image
//         src={a}
//         alt=""
//         width={800}
//         height={600}
//         className="w-full h-auto object-cover"
//       />
//       <Image
//         src={b}
//         alt=""
//         width={800}
//         height={600}
//         className="w-full h-auto object-cover"
//       />
//     </div>
//   );
// }





// export const dynamic = "force-dynamic";

// import React from "react";
// import { notFound } from "next/navigation";
// import Image from "next/image";
// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import { projects } from "../../data/projects";

// type PageProps = {
//   params: Promise<{ slug: string }>;
// };

// export default function ProjectPage({ params }: PageProps) {
//   const { slug } = React.use(params);

//   const projectIndex = projects.findIndex(
//     (p) => p.slug === slug
//   );

//   if (projectIndex === -1) notFound();

//   const project = projects[projectIndex];
//   const nextProject =
//     projects[(projectIndex + 1) % projects.length];

//   return (
//     <main className="bg-black text-white">
//       <StudioNavbar theme="projects" />

//       {/* ================= HERO (ONLY ONE) ================= */}
//       <section className="relative h-screen">
//         <Image
//           src={project.hero}
//           alt={project.title}
//           fill
//           priority
//           className="object-cover"
//         />

//         <div className="absolute inset-0 flex items-center justify-center">
//           <span className="text-[11px] tracking-widest">
//             {project.title}
//           </span>
//         </div>
//       </section>

//       {/* ================= IMAGE SECTIONS ================= */}
//       <section className="bg-black">

//         {/* ROW 2 – TWO IMAGES (THIN WHITE LINE) */}
//         <TwoImages a={project.images[0]} b={project.images[1]} />

//         {/* ROW 3 – FULL IMAGE */}
//         <FullImage src={project.images[2]} />

//         {/* ROW 4 – TWO IMAGES */}
//         <TwoImages a={project.images[3]} b={project.images[4]} />

//         {/* ROW 5 – TWO IMAGES */}
//         <TwoImages a={project.images[5]} b={project.images[6]} />

//         {/* ROW 6 – FULL IMAGE */}
//         <FullImage src={project.images[7]} />

//         {/* ROW 7 – TWO IMAGES */}
//         <TwoImages a={project.images[8]} b={project.images[9]} />

//         {/* ROW 8 – TWO IMAGES */}
//         <TwoImages a={project.images[10]} b={project.images[11]} />

//       </section>

//       {/* ================= DESCRIPTION ================= */}
//       <section className="bg-[#6b3f2d] px-20 py-28 text-sm leading-relaxed">
//         <div className="grid grid-cols-3 gap-20">

//           <div>
//             <h2 className="tracking-widest mb-6">
//               {project.title}
//             </h2>

//             <p className="opacity-90">
//               {project.description}
//             </p>

//             <div className="mt-10 space-y-4 text-xs tracking-widest">
//               <div>
//                 <p className="opacity-60">PHOTOGRAPHER</p>
//                 <p>{project.photographer}</p>
//               </div>
//               <div>
//                 <p className="opacity-60">STYLIST</p>
//                 <p>{project.stylist}</p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <p className="tracking-widest mb-6">FURNITURE</p>
//             <ul className="space-y-3">
//               {project.furniture.map((item) => (
//                 <li key={item}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="text-right tracking-widest">
//             <a
//               href={`/projects/${nextProject.slug}`}
//               className="hover:opacity-60 transition-opacity"
//             >
//               NEXT PROJECT →
//             </a>
//           </div>

//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }

// /* ================= HELPERS ================= */

// function FullImage({ src }: { src: string }) {
//   return (
//     <div className="relative h-screen">
//       <Image
//         src={src}
//         alt=""
//         fill
//         className="object-cover"
//       />
//     </div>
//   );
// }

// function TwoImages({ a, b }: { a: string; b: string }) {
//   return (
//     <div className="grid grid-cols-2 gap-px bg-white">
//       <div className="relative h-[90vh]">
//         <Image src={a} alt="" fill className="object-cover" />
//       </div>
//       <div className="relative h-[90vh]">
//         <Image src={b} alt="" fill className="object-cover" />
//       </div>
//     </div>
//   );
// }



// export const dynamic = "force-dynamic";

// import React from "react";
// import { notFound } from "next/navigation";
// import Image from "next/image";
// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import { projects } from "../../data/projects";

// type PageProps = {
//   params: Promise<{ slug: string }>;
// };

// export default function ProjectPage({ params }: PageProps) {
//   const { slug } = React.use(params);

//   const projectIndex = projects.findIndex(
//     (p) => p.slug === slug
//   );

//   if (projectIndex === -1) notFound();

//   const project = projects[projectIndex];
//   const nextProject =
//     projects[(projectIndex + 1) % projects.length];

//   const images = project.images;

//   return (
//     <main className="bg-black text-white">
//       <StudioNavbar theme="projects" />

//       {/* ================= HERO (images[0]) ================= */}
//       <section className="relative h-screen">
//         <Image
//           src={images[0]}
//           alt={project.title}
//           fill
//           priority
//           className="object-cover"
//         />

//         <div className="absolute inset-0 flex items-center justify-center">
//           <span className="text-[11px] tracking-widest">
//             {project.title}
//           </span>
//         </div>
//       </section>

//       {/* ================= IMAGE SEQUENCE ================= */}
//       <section className="bg-black">

//         {/* Row 2: 2 images */}
//         <TwoImages a={images[1]} b={images[2]} />

//         {/* Row 3: 1 image */}
//         <FullImage src={images[3]} />

//         {/* Row 4: 2 images */}
//         <TwoImages a={images[4]} b={images[5]} />

//         {/* Row 5: 2 images */}
//         <TwoImages a={images[6]} b={images[7]} />

//         {/* Row 6: 1 image */}
//         <FullImage src={images[8]} />

//         {/* Row 7: 2 images */}
//         <TwoImages a={images[9]} b={images[10]} />

//         {/* Row 8: 2 images */}
//         <TwoImages a={images[11]} b={images[12]} />

//       </section>

//       {/* ================= DESCRIPTION ================= */}
//       <section className="bg-[#6b3f2d] px-20 py-28 text-sm leading-relaxed">
//         <div className="grid grid-cols-3 gap-20">

//           <div>
//             <h2 className="tracking-widest mb-6">
//               {project.title}
//             </h2>

//             <p className="opacity-90">
//               {project.description}
//             </p>

//             <div className="mt-10 space-y-4 text-xs tracking-widest">
//               <div>
//                 <p className="opacity-60">PHOTOGRAPHER</p>
//                 <p>{project.photographer}</p>
//               </div>
//               <div>
//                 <p className="opacity-60">STYLIST</p>
//                 <p>{project.stylist}</p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <p className="tracking-widest mb-6">FURNITURE</p>
//             <ul className="space-y-3">
//               {project.furniture.map((item) => (
//                 <li key={item}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="text-right tracking-widest">
//             <a
//               href={`/projects/${nextProject.slug}`}
//               className="hover:opacity-60 transition-opacity"
//             >
//               NEXT PROJECT →
//             </a>
//           </div>

//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }

// /* ================= HELPERS ================= */

// function FullImage({ src }: { src: string }) {
//   return (
//     <div className="relative h-screen">
//       <Image src={src} alt="" fill className="object-cover" />
//     </div>
//   );
// }

// function TwoImages({ a, b }: { a: string; b: string }) {
//   return (
//     <div className="grid grid-cols-2 gap-px bg-white">
//       <div className="relative h-[90vh]">
//         <Image src={a} alt="" fill className="object-cover" />
//       </div>
//       <div className="relative h-[90vh]">
//         <Image src={b} alt="" fill className="object-cover" />
//       </div>
//     </div>
//   );
// }





export const dynamic = "force-dynamic";

import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import StudioNavbar from "@/components/layout/StudioNavbar";
import Footer from "@/components/layout/Footer";
import { projects } from "../../data/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default function ProjectPage({ params }: PageProps) {
  const { slug } = React.use(params);

  const projectIndex = projects.findIndex(
    (p) => p.slug === slug
  );

  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  const images = project.images;

  return (
    <main className="bg-black text-white">
      <StudioNavbar theme="projects" />

      {/* ================= HERO ================= */}
      <section className="relative h-screen">
        <Image
          src={images[0]}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/30 z-10" />

        {/* TITLE */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <span className="text-[11px] tracking-widest">
            {project.title}
          </span>
        </div>
      </section>

      {/* ================= IMAGE SEQUENCE ================= */}
      <section className="bg-[#f6f1eb] space-y-1">

        {/* Row 2: 2 images */}
        <TwoImages a={images[1]} b={images[2]} />

        {/* Row 3: 1 image */}
        <FullImage src={images[3]} />

        {/* Row 4: 2 images */}
        <TwoImages a={images[4]} b={images[5]} />

        {/* Row 5: 2 images */}
        <TwoImages a={images[6]} b={images[7]} />

        {/* Row 6: 1 image */}
        <FullImage src={images[8]} />

        {/* Row 7: 2 images */}
        <TwoImages a={images[9]} b={images[10]} />

        {/* Row 8: 2 images */}
        <TwoImages a={images[11]} b={images[12]} />

      </section>

      {/* ================= DESCRIPTION ================= */}
      <section className="bg-[#6b3f2d] px-20 py-28 text-sm leading-relaxed">
        <div className="grid grid-cols-3 gap-20">

          <div>
            <h2 className="tracking-widest mb-6">
              {project.title}
            </h2>

            <p className="opacity-90">
              {project.description}
            </p>

            <div className="mt-10 space-y-4 text-xs tracking-widest">
              <div>
                <p className="opacity-60">PHOTOGRAPHER</p>
                <p>{project.photographer}</p>
              </div>
              <div>
                <p className="opacity-60">STYLIST</p>
                <p>{project.stylist}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="tracking-widest mb-6">FURNITURE</p>
            <ul className="space-y-3">
              {project.furniture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="text-right tracking-widest">
            <a
              href={`/projects/${nextProject.slug}`}
              className="hover:opacity-60 transition-opacity"
            >
              NEXT PROJECT →
            </a>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

/* ================= HELPERS ================= */

function FullImage({ src }: { src: string }) {
  return (
    <div className="relative h-screen">
      <Image src={src} alt="" fill className="object-cover" />
    </div>
  );
}

function TwoImages({ a, b }: { a: string; b: string }) {
  return (
    <div className="grid grid-cols-2 gap-[2px] bg-[#f6f1eb]">
      <div className="relative h-[90vh]">
        <Image src={a} alt="" fill className="object-cover" />
      </div>
      <div className="relative h-[90vh]">
        <Image src={b} alt="" fill className="object-cover" />
      </div>
    </div>
  );
}

