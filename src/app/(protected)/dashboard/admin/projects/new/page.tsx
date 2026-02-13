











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
    <main className="
      min-h-screen 
      bg-gradient-to-b 
      from-[#f3eee8] 
      via-[#efe7dd] 
      to-[#e9dfd4] 
      px-8 
      py-16
    ">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-cormorant tracking-wide text-[#2a2a2a]">
            Create Project
          </h1>
          <p className="mt-2 text-sm tracking-widest uppercase text-[#6b3f2d]">
            Studio Ashby Admin Panel
          </p>
        </div>

        {/* Card */}
        <div className="
          bg-[#fbf8f4]
          border border-[#e4dbd2]
          shadow-[0_30px_80px_rgba(0,0,0,0.05)]
          rounded-2xl
          p-10
        ">
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Project Info */}
            <SectionTitle title="Project Information" />

            <div className="grid grid-cols-2 gap-6">
              <Input label="Title" value={title} onChange={setTitle} required />
              <Input
                label="Slug"
                value={slug}
                onChange={setSlug}
                placeholder="st-james-park"
                required
              />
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

            {/* Details */}
            <SectionTitle title="Project Details" />

            <div className="grid grid-cols-2 gap-8">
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

            <div className="grid grid-cols-2 gap-8">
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

            {/* Footer */}
            <div className="flex justify-between items-center pt-10 border-t border-[#e4dbd2]">
              <button
                type="button"
                onClick={() => router.back()}
                className="
                  text-sm 
                  tracking-widest 
                  uppercase 
                  text-[#6b3f2d] 
                  underline 
                  underline-offset-4 
                  hover:opacity-70 
                  transition
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                className="
                  px-12 
                  py-4 
                  bg-[#6b3f2d] 
                  text-white 
                  tracking-widest 
                  text-xs 
                  uppercase 
                  rounded-full
                  hover:bg-[#5a3325]
                  shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                  transition-all 
                  duration-300
                "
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
    <h2 className="
      text-xs 
      tracking-[0.2em] 
      uppercase 
      text-[#6b3f2d] 
      mb-6
      pb-3
      border-b border-[#e4dbd2]
    ">
      {title}
    </h2>
  );
}

function Input({ label, value, onChange, placeholder, required = false }: any) {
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
          border-[#d4c6b8]
          bg-[#fffdfb]
          rounded-lg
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
          border-[#d4c6b8]
          bg-[#fffdfb]
          rounded-lg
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
          border-[#d4c6b8]
          bg-[#fffdfb]
          rounded-lg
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
