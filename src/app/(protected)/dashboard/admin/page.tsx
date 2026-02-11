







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
    <main className="min-h-screen bg-[#f4efe8]">
      
      {/* ================= TOP BAR ================= */}
      <div className="border-b border-[#d8d0c6] bg-white">
        <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">
          
          <div>
            <h1 className="text-3xl font-semibold tracking-wide text-[#2a2a2a]">
              Admin Panel
            </h1>
            <p className="text-xs tracking-widest text-[#6b3f2d] mt-1 uppercase">
              Studio Ashby Content Management
            </p>
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <button className="flex items-center gap-3 px-4 py-2 border border-[#d8d0c6] hover:bg-[#f4efe8] transition">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/images/user_alt_icon.png" />
                  <AvatarFallback>
                    {session?.user?.name?.substring(0, 2).toUpperCase() || "AD"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-[#333]">
                  {session?.user?.name || "Admin"}
                </span>
              </button>
            </PopoverTrigger>

            <PopoverContent className="w-48 border border-[#d8d0c6] bg-white">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-[#f4efe8]">
                <Settings size={16} />
                Profile
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={16} />
                Logout
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-8 py-14">

        {/* CARD CONTAINER */}
        <div className="bg-white border border-[#d8d0c6] p-12">

          <h2 className="text-xl font-semibold text-[#2a2a2a] mb-4">
            Welcome, {session?.user?.name || "Admin"}
          </h2>

          <p className="text-[#555] mb-10 max-w-xl leading-relaxed">
            From here you can create, update and manage projects that
            appear on the public website.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex gap-6">
            
            <a
              href="/dashboard/admin/projects"
              className="
                px-6 py-3 
                border-2 border-[#6b3f2d] 
                text-[#6b3f2d] 
                font-medium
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
                px-6 py-3 
                bg-[#2a2a2a] 
                text-white 
                font-medium
                hover:bg-black 
                transition
              "
            >
              Create New Project
            </a>

          </div>

        </div>

      </div>
    </main>
  );
};

export default AdminDashboard;
