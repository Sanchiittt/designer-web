






"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Project {
  id: string;
  title: string;
  slug: string;
  status: string;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data.data || []);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f6f1eb] flex items-center justify-center">
        <p className="text-xs tracking-widest text-[#6b3f2d]">
          LOADING PROJECTS…
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f1eb] p-10">
      {/* HEADER */}
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-cormorant text-[#6b3f2d] tracking-wide">
          Projects
        </h1>

        <Link
          href="/dashboard/admin/projects/new"
          className="
            border border-[#6b3f2d]
            px-6 py-2
            text-xs tracking-widest uppercase
            text-[#6b3f2d]
            rounded-full
            hover:bg-[#6b3f2d]
            hover:text-white
            transition
          "
        >
          + New Project
        </Link>
      </div>

      {/* TABLE */}
      <div className="
        bg-white
        border border-[#d6c6b8]
        rounded-2xl
        shadow-[0_12px_40px_rgba(0,0,0,0.05)]
        overflow-hidden
      ">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#d6c6b8] text-left text-xs tracking-widest text-[#6b3f2d] bg-[#faf7f4]">
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Slug</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="
                  border-b border-[#eee]
                  hover:bg-[#f9f5f1]
                  transition
                "
              >
                <td className="px-6 py-4 font-medium text-[#2a2a2a]">
                  {project.title}
                </td>

                <td className="px-6 py-4 text-xs text-gray-500">
                  {project.slug}
                </td>

                <td className="px-6 py-4">
                  <span
                    className="
                      inline-block
                      px-3 py-1
                      text-[10px]
                      tracking-widest
                      uppercase
                      rounded-full
                      bg-[#6b3f2d]
                      text-white
                    "
                  >
                    {project.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-right space-x-4">
                  <Link
                    href={`/dashboard/admin/projects/${project.id}`}
                    className="
                      text-xs tracking-widest uppercase
                      text-[#6b3f2d]
                      hover:underline
                    "
                  >
                    Edit
                  </Link>

                  <button
                    onClick={async () => {
                      if (!confirm("Delete this project?")) return;
                      await fetch(`/api/admin/projects?id=${project.id}`, {
                        method: "DELETE",
                      });
                      location.reload();
                    }}
                    className="
                      text-xs tracking-widest uppercase
                      text-red-600
                      hover:underline
                    "
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
