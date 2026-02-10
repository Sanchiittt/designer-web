"use client";

import { useCurrentRole } from "@/hooks/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const role = useCurrentRole();

  useEffect(() => {
    if (!role) {
      router.replace("/auth/login");
      return;
    }

    if (role === "ADMIN") {
      router.replace("/dashboard/admin");
    } else if (role === "USER") {
      router.replace("/dashboard/user");
    }
  }, [role, router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <svg
        className="animate-spin h-5 w-5 mr-3 text-gray-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      Loading...
    </div>
  );
}
