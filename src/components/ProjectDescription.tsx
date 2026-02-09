export default function ProjectDescription({
  project,
  onNext,
}: any) {
  return (
    <section className="bg-[#6b3f2d] text-[#f6efe8] px-16 py-24 text-sm tracking-wide">

      <div className="grid grid-cols-3 gap-20">

        {/* LEFT */}
        <div className="col-span-2 space-y-10">
          <h2 className="tracking-widest">{project.title}</h2>
          <p className="leading-relaxed max-w-2xl">
            {project.description}
          </p>

          <div className="space-y-4">
            <div>
              <div className="opacity-60">PHOTOGRAPHER</div>
              {project.photographer}
            </div>

            <div>
              <div className="opacity-60">STYLIST</div>
              {project.stylist}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="tracking-widest">FURNITURE</div>
          {project.furniture.map((item: string) => (
            <div key={item}>{item}</div>
          ))}

          <button
            onClick={onNext}
            className="pt-12 tracking-widest opacity-70 hover:opacity-100 transition"
          >
            NEXT PROJECT →
          </button>
        </div>

      </div>
    </section>
  );
}
