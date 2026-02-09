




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
      <StudioNavbar />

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
