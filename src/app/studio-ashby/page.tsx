


// "use client";

// import StudioNavbar from "@/components/layout/StudioNavbar";
// import HoverImage from "@/components/ui/HoverImage";

// export default function StudioAshbyPage() {
//   return (
//     <main className="bg-black text-white">
//       <StudioNavbar />

//       {/* IMAGE GRID */}
//       <section className="pt-32">

//         {/* Row 1 */}
//         <div className="grid grid-cols-2 gap-px bg-white">
//           <HoverImage src="/images/studio/img1.jpg" label="PRIVATE RESIDENCE" />
//           <HoverImage src="/images/studio/img2.jpg" label="TOWNHOUSE" />
//         </div>

//         <div className="h-px bg-white" />

//         {/* Big image */}
//         <HoverImage src="/images/studio/img3.jpg" label="COUNTRY HOUSE" large />

//         <div className="h-px bg-white" />

//         {/* Row 3 */}
//         <div className="grid grid-cols-2 gap-px bg-white">
//           <HoverImage src="/images/studio/img4.jpg" label="APARTMENT" />
//           <HoverImage src="/images/studio/img5.jpg" label="VILLA" />
//         </div>
//       </section>

//       {/* CLEAN FOOTER */}
//       <footer className="mt-24 border-t border-white/30 px-12 py-10 text-[11px] tracking-widest font-inter text-white/80">
//         <div className="flex justify-between items-center">
//           <span>© STUDIO ASHBY</span>
//           <div className="flex gap-10">
//             <span className="hover:text-white cursor-pointer">INSTAGRAM</span>
//             <span className="hover:text-white cursor-pointer">CONTACT</span>
//             <span className="hover:text-white cursor-pointer">PRIVACY</span>
//           </div>
//         </div>
//       </footer>
//     </main>
//   );
// }




"use client";

import StudioNavbar from "@/components/layout/StudioNavbar";
import HoverImage from "@/components/ui/HoverImage";
import Footer from "@/components/layout/Footer";
export default function StudioAshbyPage() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <StudioNavbar />

      {/* IMAGES – NO PADDING, NO MARGIN */}
      <div className="relative">

        {/* ROW 1 */}
        <div className="grid grid-cols-2 gap-px bg-white">
          <HoverImage
            src="/images/studio/img1.jpg"
            label="ST JAMES'S PARK APARTMENT"
          />
          <HoverImage
            src="/images/studio/img2.jpg"
            label="KENSINGTON PIED-À-TERRE"
          />
        </div>

        {/* ROW 2 */}
        <div className="w-full">
          <HoverImage
            src="/images/studio/img3.jpg"
            label="COUNTRY HOUSE"
          />
        </div>

        {/* ROW 3 */}
        <div className="grid grid-cols-2 gap-px bg-white">
          <HoverImage
            src="/images/studio/img4.jpg"
            label="APARTMENT"
          />
          <HoverImage
            src="/images/studio/img5.jpg"
            label="VILLA"
          />
        </div>

      </div>

      <Footer/>
    </main>
  );
}
