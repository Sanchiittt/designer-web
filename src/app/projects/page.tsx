


"use client";

import { useEffect, useState } from "react";
import StudioNavbar from "@/components/layout/StudioNavbar";
import Footer from "@/components/layout/Footer";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectCardSkeleton from "@/components/ui/ProjectCardSkeleton";



const FRAME_COLORS = [
  "#7a5a48", // brown
  "#6b6a3c", // olive
  "#4e5f73", // muted blue
  "#8b4a3a", // terracotta
];



interface Project {
  id: string;
  title: string;
  slug: string;
  featuredImage: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => {
        setProjects(data.data || []);
        setLoading(false);
      });
  }, []);

 if (loading) {
  return (
    <main className="bg-[#f6f1eb] text-black">
      <StudioNavbar />

      <section className="pt-40 px-12 grid grid-cols-3 gap-x-10 gap-y-20">
        {Array.from({ length: 9 }).map((_, i) => (
          <ProjectCardSkeleton key={i} />
        ))}
      </section>

      <Footer />
    </main>
  );
}


  return (
    <main className="bg-[#f6f1eb] text-black">
      <StudioNavbar />

      {/* <section className="pt-40 px-12 grid grid-cols-3 gap-x-10 gap-y-20">
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            src={project.featuredImage}
            title={project.title}
            href={`/projects/${project.slug}`}
          />
        ))}
      </section> */}

      <section className="pt-40 px-12 grid grid-cols-3 gap-x-10 gap-y-20">
  {projects.map((project, i) => (
    <ProjectCard
      key={project.id}
      src={project.featuredImage}
      title={project.title}
      href={`/projects/${project.slug}`}
      frameColor={FRAME_COLORS[i % FRAME_COLORS.length]}
    />
  ))}
</section>


      <Footer />
    </main>
  );
}
