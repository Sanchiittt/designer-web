// "use client";

// import { useEffect, useState } from "react";

// interface Project {
//   id: string;
//   title: string;
//   slug: string;
//   status: string;
// }

// export default function AdminProjectsPage() {
//   const [projects, setProjects] = useState<Project[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("/api/admin/projects")
//       .then(res => res.json())
//       .then(data => {
//         setProjects(data.data || []);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p className="p-6">Loading projects...</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-semibold mb-6">
//         Projects
//       </h1>

//       <table className="w-full border">
//         <thead>
//           <tr className="border-b text-left">
//             <th className="p-2">Title</th>
//             <th className="p-2">Slug</th>
//             <th className="p-2">Status</th>
//             <th className="p-2">Actions</th>

//           </tr>
//         </thead>

//         <tbody>
//           {projects.map(project => (
//             <tr key={project.id} className="border-b">
//               <td className="p-2">{project.title}</td>
//               <td className="p-2 text-sm text-gray-500">
//                 {project.slug}
//               </td>
//               <td className="p-2">{project.status}</td>

//               <td className="p-2 space-x-2">
//   <button
//     onClick={async () => {
//       if (!confirm("Delete this project?")) return;

//       await fetch(`/api/admin/projects?id=${project.id}`, {
//         method: "DELETE",
//       });

//       location.reload();
//     }}
//     className="text-red-600 text-sm"
//   >
//     Delete
//   </button>
// </td>
// <a
//   href={`/dashboard/admin/projects/${project.id}`}
//   className="text-blue-600 text-sm"
// >
//   Edit
// </a>


//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }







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
          className="border border-[#6b3f2d] px-6 py-2 text-xs tracking-widest uppercase text-[#6b3f2d] hover:bg-[#6b3f2d] hover:text-white transition"
        >
          + New Project
        </Link>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-[#d6c6b8]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#d6c6b8] text-left text-xs tracking-widest text-[#6b3f2d]">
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
                className="border-b border-[#eee] hover:bg-[#faf7f4]"
              >
                <td className="px-6 py-4 font-medium">
                  {project.title}
                </td>

                <td className="px-6 py-4 text-xs text-gray-500">
                  {project.slug}
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1 text-[10px] tracking-widest bg-[#6b3f2d] text-white">
                    {project.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-right space-x-4">
                  <Link
                    href={`/dashboard/admin/projects/${project.id}`}
                    className="text-xs tracking-widest uppercase text-[#6b3f2d]"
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
                    className="text-xs tracking-widest uppercase text-red-600"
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
