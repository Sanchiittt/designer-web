





"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { LogOut, Settings } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

const AdminDashboard = () => {
  const { data: session } = useSession();

  const handleLogout = async () => {
    await signOut({
      redirect: true,
      callbackUrl: "/login",
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f4efe8] via-[#efe7dd] to-[#e9dfd4]">

      {/* ================= TOP BAR ================= */}
      <header className="bg-[#fbf8f4] border-b border-[#e4dbd2] backdrop-blur-sm">

        <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-semibold tracking-wide text-[#2a2a2a]">
              Admin Panel
            </h1>
            <p className="mt-1 text-[11px] tracking-widest uppercase text-[#6b3f2d]">
              Studio Ashby · Content Management
            </p>
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <button
                className="
                  flex items-center gap-3 px-4 py-2
                  rounded-lg
                  border border-[#ded6cc]
                  bg-white
                  hover:bg-[#f4efe8]
                  transition
                "
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/images/user_alt_icon.png" />
                  <AvatarFallback>
                    {session?.user?.name?.substring(0, 2).toUpperCase() || "AD"}
                  </AvatarFallback>
                </Avatar>

                <span className="text-sm font-medium text-[#2a2a2a]">
                  {session?.user?.name || "Admin"}
                </span>
              </button>
            </PopoverTrigger>

            <PopoverContent
              align="end"
              className="w-48 rounded-lg border border-[#ded6cc] bg-white p-1"
            >
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm rounded-md hover:bg-[#f4efe8] transition">
                <Settings size={16} />
                Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm rounded-md text-red-600 hover:bg-red-50 transition"
              >
                <LogOut size={16} />
                Logout
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-8 py-16">

        <div className="bg-[#fbf8f4] border border-[#e4dbd2] rounded-2xl p-14 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">


          <h2 className="text-2xl font-semibold text-[#2a2a2a] mb-3">
            Welcome, {session?.user?.name || "Admin"}
          </h2>

          <p className="text-sm text-[#555] max-w-xl leading-relaxed mb-12">
            Use this dashboard to create, update, and manage projects that
            appear on the public website. Changes made here reflect instantly
            on the live site.
          </p>

          {/* ACTIONS */}
          <div className="flex flex-wrap gap-5">

            <a
              href="/dashboard/admin/projects"
              className="
                inline-flex items-center justify-center
                px-8 py-3
                rounded-full
                border border-[#6b3f2d]
                text-[#6b3f2d]
                text-sm font-medium tracking-wide
                hover:bg-[#6b3f2d]
                hover:text-white
                transition
              "
            >
              Manage Projects
            </a>

            <a
              href="/dashboard/admin/projects/new"
              className="
                inline-flex items-center justify-center
                px-8 py-3
                rounded-full
                bg-[#2a2a2a]
                text-white
                text-sm font-medium tracking-wide
                hover:bg-black
                transition
              "
            >
              Create New Project
            </a>

          </div>

        </div>

      </section>
    </main>
  );
};

export default AdminDashboard;
