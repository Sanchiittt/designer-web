// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function NewProjectPage() {
//   const router = useRouter();

//   const [title, setTitle] = useState("");
//   const [slug, setSlug] = useState("");
//   const [description, setDescription] = useState("");
//   const [featuredImage, setFeaturedImage] = useState("");

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();

//     const res = await fetch("/api/admin/projects", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         action: "create",
//         title,
//         slug,
//         description,
//         featuredImage,
//         status: "PUBLISHED",
//       }),
//     });

//     if (res.ok) {
//       router.push("/dashboard/admin/projects");
//     } else {
//       alert("Failed to create project");
//     }
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="max-w-xl p-6 space-y-4"
//     >
//       <h1 className="text-2xl font-semibold">
//         Create Project
//       </h1>

//       <input
//         placeholder="Title"
//         className="w-full border p-2"
//         value={title}
//         onChange={e => setTitle(e.target.value)}
//       />

//       <input
//         placeholder="Slug (st-james-park)"
//         className="w-full border p-2"
//         value={slug}
//         onChange={e => setSlug(e.target.value)}
//       />

//       <textarea
//         placeholder="Description"
//         className="w-full border p-2"
//         value={description}
//         onChange={e => setDescription(e.target.value)}
//       />

//       <input
//         placeholder="Featured Image URL"
//         className="w-full border p-2"
//         value={featuredImage}
//         onChange={e => setFeaturedImage(e.target.value)}
//       />

//       <button
//         type="submit"
//         className="bg-black text-white px-4 py-2"
//       >
//         Create
//       </button>
//     </form>
//   );
// }






"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProjectPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [category, setCategory] = useState("APARTMENT");
  const [status, setStatus] = useState("PUBLISHED");
  const [photographer, setPhotographer] = useState("");
  const [stylist, setStylist] = useState("");
  const [furniture, setFurniture] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        title,
        slug,
        description,
        featuredImage,
        category,
        status,
        photographer,
        stylist,
        furniture: furniture
          .split(",")
          .map(item => item.trim())
          .filter(Boolean),
      }),
    });

    if (res.ok) {
      router.push("/dashboard/admin/projects");
    } else {
      alert("Failed to create project");
    }
  }

  return (
    <main className="min-h-screen bg-[#f3eee8] px-8 py-24">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl font-cormorant tracking-wide text-[#2a2a2a]">
            Create Project
          </h1>
          <p className="mt-2 text-sm tracking-widest uppercase text-[#6b3f2d]">
            Studio Ashby Admin Panel
          </p>
        </div>

        {/* Card */}
        <div className="bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] p-16">

          <form onSubmit={handleSubmit} className="space-y-14">

            {/* Basic Info */}
            <SectionTitle title="Project Information" />

            <div className="grid grid-cols-2 gap-10">
              <Input label="Title" value={title} onChange={setTitle} required />
              <Input label="Slug" value={slug} onChange={setSlug} placeholder="st-james-park" required />
            </div>

            <Textarea
              label="Description"
              value={description}
              onChange={setDescription}
              rows={4}
            />

            <Input
              label="Featured Image Path"
              value={featuredImage}
              onChange={setFeaturedImage}
              placeholder="/images/projects/st-james-park/1.jpg"
            />

            {/* Metadata */}
            <SectionTitle title="Project Details" />

            <div className="grid grid-cols-2 gap-10">
              <Select
                label="Category"
                value={category}
                onChange={setCategory}
                options={[
                  "APARTMENT",
                  "HOUSE",
                  "VILLA",
                  "TOWNHOUSE",
                  "PENTHOUSE",
                  "COMMERCIAL",
                  "OTHER",
                ]}
              />

              <Select
                label="Status"
                value={status}
                onChange={setStatus}
                options={["PUBLISHED", "DRAFT"]}
              />
            </div>

            <div className="grid grid-cols-2 gap-10">
              <Input label="Photographer" value={photographer} onChange={setPhotographer} />
              <Input label="Stylist" value={stylist} onChange={setStylist} />
            </div>

            <Textarea
              label="Furniture (comma separated)"
              value={furniture}
              onChange={setFurniture}
              rows={3}
              placeholder="Dining Chair, Marble Table, Pendant Lamp"
            />

            {/* Buttons */}
            <div className="flex justify-between items-center pt-10 border-t border-[#eee]">

              <button
                type="button"
                onClick={() => router.back()}
                className="text-sm tracking-widest uppercase text-[#6b3f2d] hover:opacity-70 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-10 py-4 bg-[#2a2a2a] text-white tracking-widest text-xs uppercase hover:bg-black transition duration-300"
              >
                Create Project
              </button>

            </div>

          </form>
        </div>
      </div>
    </main>
  );
}

/* ---------- COMPONENTS ---------- */

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-xs tracking-widest uppercase text-[#6b3f2d] mb-6">
      {title}
    </h2>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  required = false,
}: any) {
  return (
    <div className="space-y-3">
      <label className="text-xs tracking-widest uppercase text-[#6b3f2d]">
        {label}
      </label>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="
          w-full
          border
          border-[#b89f8a]
          bg-white
          px-4
          py-3
          text-sm
          focus:outline-none
          focus:border-[#6b3f2d]
          focus:ring-2
          focus:ring-[#6b3f2d]/20
          transition
        "
      />
    </div>
  );
}


function Textarea({ label, value, onChange, rows, placeholder }: any) {
  return (
    <div className="space-y-3">
      <label className="text-xs tracking-widest uppercase text-[#6b3f2d]">
        {label}
      </label>

      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full
          border
          border-[#b89f8a]
          bg-white
          px-4
          py-3
          text-sm
          resize-none
          focus:outline-none
          focus:border-[#6b3f2d]
          focus:ring-2
          focus:ring-[#6b3f2d]/20
          transition
        "
      />
    </div>
  );
}


function Select({ label, value, onChange, options }: any) {
  return (
    <div className="space-y-3">
      <label className="text-xs tracking-widest uppercase text-[#6b3f2d]">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          border
          border-[#b89f8a]
          bg-white
          px-4
          py-3
          text-sm
          focus:outline-none
          focus:border-[#6b3f2d]
          focus:ring-2
          focus:ring-[#6b3f2d]/20
          transition
        "
      >
        {options.map((option: string) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

