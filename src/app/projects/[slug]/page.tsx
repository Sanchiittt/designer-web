








import { notFound } from "next/navigation";
import Image from "next/image";
import StudioNavbar from "@/components/layout/StudioNavbar";
import Footer from "@/components/layout/Footer";
import { db } from "@/db";
import { ProjectsTable } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [project] = await db
    .select()
    .from(ProjectsTable)
    .where(eq(ProjectsTable.slug, slug))
    .limit(1);

  if (!project) notFound();

  // ✅ AUTO LOAD IMAGES (UNCHANGED)
  const images = Array.from({ length: 12 }, (_, i) =>
    `/images/projects/${slug}/${i + 1}.jpg`
  );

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
          <span className="text-[11px] tracking-widest uppercase">
            {project.title}
          </span>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="bg-[#f6f1eb] space-y-[2px]">

        <TwoImages a={images[1]} b={images[2]} />

        <FullImage src={images[3]} />

        <TwoImages a={images[4]} b={images[5]} />

        <TwoImages a={images[6]} b={images[7]} />

        <FullImage src={images[8]} />

      </section>



      {/* ================= DESCRIPTION ================= */}
<section className="bg-[#6b3f2d] px-20 py-28 text-sm leading-relaxed text-white">
  <div className="grid grid-cols-3 gap-20">

    {/* LEFT: DESCRIPTION */}
    <div>
      <h2 className="tracking-widest mb-6 uppercase">
        {project.title}
      </h2>

      <p className="opacity-90">
        {project.description}
      </p>

      {/* CREDITS */}
      <div className="mt-10 space-y-4 text-xs tracking-widest">
        {project.photographer && (
          <div>
            <p className="opacity-60">PHOTOGRAPHER</p>
            <p>{project.photographer}</p>
          </div>
        )}

        {project.stylist && (
          <div>
            <p className="opacity-60">STYLIST</p>
            <p>{project.stylist}</p>
          </div>
        )}
      </div>
    </div>

    {/* CENTER: FURNITURE */}
    <div>
      <p className="tracking-widest mb-6 uppercase">
        FURNITURE
      </p>

      <ul className="space-y-3">
        {(project.furniture as string[])?.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>

    {/* RIGHT: NEXT PROJECT (placeholder for now) */}
    <div className="text-right tracking-widest text-xs">
      <span className="opacity-60">NEXT PROJECT →</span>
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
    <div className="relative h-screen bg-[#f6f1eb]">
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
