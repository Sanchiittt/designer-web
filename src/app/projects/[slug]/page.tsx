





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
      <StudioNavbar />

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

