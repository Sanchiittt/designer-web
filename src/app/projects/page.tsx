// "use client";

// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import ProjectCard from "@/components/ui/ProjectCard";

// const PROJECTS = [
//   { src: "/images/projects/1.jpg", title: "ST JAMES'S PARK APARTMENT" },
//   { src: "/images/projects/2.jpg", title: "VILLA ROBERT GRAVES" },
//   { src: "/images/projects/3.jpg", title: "ST GERMAIN GRAND APARTMENT" },

//   { src: "/images/projects/4.jpg", title: "PARKSIDE FAMILY HOME" },
//   { src: "/images/projects/5.jpg", title: "SAN FRANCISCO APARTMENT" },
//   { src: "/images/projects/6.jpg", title: "BELGRAVIA JEWEL BOX" },

//   { src: "/images/projects/7.jpg", title: "MAYFAIR PIED-À-TERRE" },
//   { src: "/images/projects/8.jpg", title: "BRIGHTON BEACH HOUSE" },
//   { src: "/images/projects/9.jpg", title: "PARISIAN BOLTHOLE" },

//   { src: "/images/projects/10.jpg", title: "KENSINGTON PIED-À-TERRE" },
//   { src: "/images/projects/11.jpg", title: "HOLLAND PARK TOWNHOUSE" },
//   { src: "/images/projects/12.jpg", title: "THE BLEWCOAT SCHOOL" },

//   { src: "/images/projects/13.jpg", title: "KENSINGTON VILLA" },
//   { src: "/images/projects/14.jpg", title: "SOPHIE'S FAMILY HOME" },
//   { src: "/images/projects/15.jpg", title: "KENSINGTON FAMILY TOWNHOUSE" },

//   { src: "/images/projects/16.jpg", title: "PETER PAN HOUSE" },
//   { src: "/images/projects/17.jpg", title: "COVENT GARDEN PENTHOUSE" },
//   { src: "/images/projects/18.jpg", title: "RIVERSIDE PENTHOUSE" },
// ];

// export default function ProjectsPage() {
//   return (
//     <main className="bg-[#f6f1ec] text-black">
//       <StudioNavbar />

//       <section className="pt-32 px-10">
//         <div className="grid grid-cols-3 gap-x-10 gap-y-24">
//           {PROJECTS.map((project, i) => (
//             <ProjectCard
//               key={i}
//               src={project.src}
//               title={project.title}
//               index={i}
//             />
//           ))}
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }




// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import ProjectCard from "@/components/ui/ProjectCard";

// const FRAME_COLORS = [
//   "#7a5a48", // brown
//   "#6b6a3c", // olive
//   "#4e5f73", // muted blue
//   "#8b4a3a", // terracotta
// ];

// const PROJECTS = Array.from({ length: 18 }).map((_, i) => ({
//   src: `/images/projects/${i + 1}.jpg`,
//   title: `PROJECT ${i + 1}`,
//   frameColor: FRAME_COLORS[i % FRAME_COLORS.length],
// }));

// export default function ProjectsPage() {
//   return (
//     <main className="bg-[#f6f1eb] text-black">
//       <StudioNavbar theme="projects" />

//       <section className="pt-40 px-12 grid grid-cols-3 gap-x-10 gap-y-20">
//         {PROJECTS.map((p, i) => (
//           <ProjectCard
//             key={i}
//             src={p.src}
//             title={p.title}
//             frameColor={p.frameColor}
//           />
//         ))}
//       </section>

//       <div className="mt-32">
//         <Footer />
//       </div>
//     </main>
//   );
// }


import StudioNavbar from "@/components/layout/StudioNavbar";
import Footer from "@/components/layout/Footer";
import ProjectCard from "@/components/ui/ProjectCard";
import { PROJECTS } from "../data/projects";

const FRAME_COLORS = [
  "#7a5a48", // brown
  "#6b6a3c", // olive
  "#4e5f73", // muted blue
  "#8b4a3a", // terracotta
];

export default function ProjectsPage() {
  return (
    <main className="bg-[#f6f1eb] text-black">
      <StudioNavbar theme="projects" />

      <section className="pt-40 px-12 grid grid-cols-3 gap-x-10 gap-y-20">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.slug}
            src={project.src}
            title={project.title}
            slug={project.slug}
            frameColor={FRAME_COLORS[i % FRAME_COLORS.length]}
          />
        ))}
      </section>

      <div className="mt-32">
        <Footer />
      </div>
    </main>
  );
}
