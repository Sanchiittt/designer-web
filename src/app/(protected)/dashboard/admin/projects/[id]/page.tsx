









"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const CATEGORIES = [
  "APARTMENT",
  "HOUSE",
  "VILLA",
  "TOWNHOUSE",
  "PENTHOUSE",
  "COMMERCIAL",
  "OTHER",
];

const STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"];

export default function EditProjectPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [category, setCategory] = useState("APARTMENT");
  const [status, setStatus] = useState("DRAFT");
  const [location, setLocation] = useState("");
  const [photographer, setPhotographer] = useState("");
  const [stylist, setStylist] = useState("");
  const [furniture, setFurniture] = useState("");

  useEffect(() => {
    fetch("/api/admin/projects")
      .then((res) => res.json())
      .then((data) => {
        const project = data.data.find((p: any) => p.id === id);
        if (!project) return;

        setTitle(project.title || "");
        setSlug(project.slug || "");
        setDescription(project.description || "");
        setFeaturedImage(project.featuredImage || "");
        setCategory(project.category || "APARTMENT");
        setStatus(project.status || "DRAFT");
        setLocation(project.location || "");
        setPhotographer(project.photographer || "");
        setStylist(project.stylist || "");
        setFurniture((project.furniture || []).join(", "));
        setLoading(false);
      });
  }, [id]);

  async function handleSave() {
    await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update",
        id,
        title,
        slug,
        description,
        featuredImage,
        category,
        status,
        location,
        photographer,
        stylist,
        furniture: furniture
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean),
      }),
    });

    router.push("/dashboard/admin/projects");
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xs tracking-widest text-[#6b3f2d]">
        LOADING PROJECT…
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4efe8] px-6 py-20 flex justify-center">
      <div className="w-full max-w-4xl">

        {/* HEADER */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-cormorant text-[#6b3f2d]">
            Edit Project
          </h1>
          <p className="text-xs tracking-widest uppercase text-gray-500 mt-2">
            Update project details
          </p>
        </div>

        {/* FORM CARD */}
        <div className="
          bg-white
          rounded-2xl
          border border-[#e1d6cb]
          shadow-[0_20px_60px_rgba(0,0,0,0.06)]
          p-12
        ">
          <div className="grid grid-cols-2 gap-x-10 gap-y-8">
            <Field label="Title" value={title} onChange={setTitle} />
            <Field label="Slug" value={slug} onChange={setSlug} />

            <Select
              label="Status"
              value={status}
              options={STATUSES}
              onChange={setStatus}
            />

            <Select
              label="Category"
              value={category}
              options={CATEGORIES}
              onChange={setCategory}
            />

            <Field
              label="Featured Image"
              value={featuredImage}
              onChange={setFeaturedImage}
              placeholder="/images/projects/st-james-park/1.jpg"
            />

            <Field label="Location" value={location} onChange={setLocation} />
            <Field label="Photographer" value={photographer} onChange={setPhotographer} />
            <Field label="Stylist" value={stylist} onChange={setStylist} />
          </div>

          {/* DESCRIPTION */}
          <div className="mt-10">
            <Textarea
              label="Description"
              value={description}
              onChange={setDescription}
            />
          </div>

          {/* FURNITURE */}
          <div className="mt-10">
            <Field
              label="Furniture (comma separated)"
              value={furniture}
              onChange={setFurniture}
              placeholder="Sofa, Dining Table, Armchair"
            />
          </div>

          {/* ACTIONS */}
          <div className="mt-14 flex justify-center gap-6">
            <button
              onClick={handleSave}
              className="
                bg-[#6b3f2d]
                text-white
                px-12 py-3
                text-xs tracking-widest uppercase
                rounded-full
                hover:bg-[#5a3426]
                transition
              "
            >
              Save Changes
            </button>

            <button
              onClick={() => router.back()}
              className="
                border border-[#6b3f2d]
                px-12 py-3
                text-xs tracking-widest uppercase
                text-[#6b3f2d]
                rounded-full
                hover:bg-[#6b3f2d]
                hover:text-white
                transition
              "
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ---------- UI HELPERS ---------- */

function Field({ label, value, onChange, placeholder }: any) {
  return (
    <div>
      <label className="block mb-2 text-xs tracking-widest uppercase text-[#6b3f2d]">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full
          rounded-md
          border border-[#c9b8a6]
          px-4 py-3
          text-sm
          focus:outline-none
          focus:border-[#6b3f2d]
          focus:ring-2 focus:ring-[#6b3f2d]/20
          transition
        "
      />
    </div>
  );
}

function Textarea({ label, value, onChange }: any) {
  return (
    <div>
      <label className="block mb-2 text-xs tracking-widest uppercase text-[#6b3f2d]">
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          rounded-md
          border border-[#c9b8a6]
          px-4 py-3
          text-sm
          resize-none
          focus:outline-none
          focus:border-[#6b3f2d]
          focus:ring-2 focus:ring-[#6b3f2d]/20
          transition
        "
      />
    </div>
  );
}

function Select({ label, value, options, onChange }: any) {
  return (
    <div>
      <label className="block mb-2 text-xs tracking-widest uppercase text-[#6b3f2d]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          rounded-md
          border border-[#c9b8a6]
          bg-white
          px-4 py-3
          text-sm
          focus:outline-none
          focus:border-[#6b3f2d]
          focus:ring-2 focus:ring-[#6b3f2d]/20
          transition
        "
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
