



// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// export default function StudioNavbar() {
//   const router = useRouter();

//   const [hidden, setHidden] = useState(false);

//   useEffect(() => {
//     const onScroll = () => {
//       setHidden(window.scrollY > 120);
//     };
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <nav
//       className={`fixed top-0 left-0 w-full z-50 transition-opacity duration-700 ease-out
//         ${hidden ? "opacity-0 pointer-events-none" : "opacity-100"}
//       `}
//     >
//       <div className="px-10 pt-7 grid grid-cols-3 items-center text-white tracking-widest">

//         {/* LEFT: LOGO */}
//         <div className="font-cormorant text-lg justify-self-start">
//           STUDIO ASHBY
//         </div>

//         {/* CENTER: ALL NAV ITEMS (THIS IS THE KEY FIX) */}
//         <div className="flex gap-8 font-inter text-sm justify-self-center">
//           <span
//   className="cursor-pointer"
//   onClick={() => router.push("/projects")}
// >
//   CONTACT
// </span>
//           <span
//   className="cursor-pointer"
//   onClick={() => router.push("/about")}
// >
//   ABOUT
// </span>
// <span
//   className="cursor-pointer"
//   onClick={() => router.push("/contact")}
// >
//   CONTACT
// </span>
//           <span className="cursor-pointer">STORE</span>
//         </div>

//         {/* RIGHT: SYMBOL */}
//         <div className="font-cormorant text-xl justify-self-end">
//           S
//         </div>

//       </div>
//     </nav>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function StudioNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHidden(window.scrollY > 120);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ AUTO-DETECT PAGE → COLOR
  const isBrownPage =
    pathname === "/projects" || pathname === "/privacy-policy";

  const textColor = isBrownPage
    ? "text-[#7a5a48]" // brown
    : "text-white";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50
        transition-opacity duration-700 ease-out
        ${hidden ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
    >
      <div
        className={`px-10 pt-7 grid grid-cols-3 items-center tracking-widest ${textColor}`}
      >
        {/* LEFT: LOGO */}
        <div className="font-cormorant text-lg justify-self-start">
          <span
              className="cursor-pointer"
              onClick={() => router.push("/studio-ashby")}
            >STUDIO ASHBY</span>
        </div>

        {/* CENTER NAV */}
        <div className="flex items-center justify-center gap-10 font-inter text-[13px]">
          {/* LEFT GROUP */}
          <div className="flex gap-8">
            <span
              className="cursor-pointer"
              onClick={() => router.push("/projects")}
            >
              PROJECTS
            </span>
            <span
              className="cursor-pointer"
              onClick={() => router.push("/about")}
            >
              ABOUT
            </span>
          </div>

          {/* RIGHT GROUP */}
          <div className="flex gap-8">
            <span
              className="cursor-pointer"
              onClick={() => router.push("/contact")}
            >
              CONTACT
            </span>
            {/* <span className="cursor-pointer">STORE</span> */}
          </div>
        </div>

        {/* RIGHT: SYMBOL */}
        <div className="font-cormorant text-xl justify-self-end">
          S
        </div>
      </div>
    </nav>
  );
}

