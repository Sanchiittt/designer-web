// export default function Footer() {
//   return (
//     <footer className="bg-[#6b3f2d] text-white px-12 py-10 text-xs tracking-widest font-inter">
//       <div className="flex justify-between items-center">

//         <span className="font-cormorant text-lg">
//           STUDIO ASHBY
//         </span>

//         <div className="flex gap-12">
//           {["CONTACT", "INSTAGRAM", "CAREERS", "SUBSCRIBE", "PRIVACY POLICY"].map(
//             (item) => (
//               <span
//                 key={item}
//                 className="cursor-pointer transition-opacity duration-300 hover:opacity-50"
//               >
//                 {item}
//               </span>
//             )
//           )}
//         </div>

//         <div className="text-right text-[10px] opacity-70">
//           © 2026 Studio Ashby
//           <br />
//           Site by StudioSmall
//         </div>
//       </div>
//     </footer>
//   );
// }




"use client";

import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="bg-[#6b3f2d] text-white px-12 py-10 text-xs tracking-widest font-inter">
      <div className="flex justify-between items-center">
        {/* LEFT */}
        <span className="font-cormorant text-lg">
          STUDIO ASHBY
        </span>

        {/* CENTER LINKS */}
        <div className="flex gap-12">
           <span className="cursor-pointer transition-opacity duration-300 hover:opacity-50"
           onClick={() => router.push("/projects")}>
            PROJECTS
          </span>
           <span className="cursor-pointer transition-opacity duration-300 hover:opacity-50"
           onClick={() => router.push("/about")}>
            ABOUT
          </span>
          <span
            className="cursor-pointer transition-opacity duration-300 hover:opacity-50"
            onClick={() => router.push("/contact")}
          >
            CONTACT
          </span>

        

          <span className="cursor-pointer transition-opacity duration-300 hover:opacity-50">
            CAREERS
          </span>

          <span className="cursor-pointer transition-opacity duration-300 hover:opacity-50">
            SUBSCRIBE
          </span>

          <span className="cursor-pointer transition-opacity duration-300 hover:opacity-50">
            PRIVACY POLICY
          </span>
        </div>

        {/* RIGHT */}
        <div className="text-right text-[10px] opacity-70">
          © 2026 Studio Ashby
          <br />
          Site by StudioSmall
        </div>
      </div>
    </footer>
  );
}

