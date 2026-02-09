// "use client";

// import StudioNavbar from "@/components/layout/StudioNavbar";
// import Footer from "@/components/layout/Footer";
// import FadeIn from "@/components/ui/FadeIn";

// export default function ContactPage() {
//   return (
//  <main className="bg-gradient-to-b from-[#f3eee8] to-[#e6ded4] text-black">



//       <StudioNavbar />

//       {/* PAGE CONTENT */}
//       <section className="pt-40 pb-32 px-16 max-w-[1400px] mx-auto">
//         <FadeIn>
//           <h1 className="text-4xl font-cormorant text-center mb-20">
//             Drop a Message
//           </h1>
//         </FadeIn>

//         <div className="grid grid-cols-2 gap-24">
//           {/* LEFT – CONTACT INFO */}
//           <FadeIn delay={100}>
//             <div className="bg-[#fafafa] rounded-2xl p-10 space-y-6">
//               <h2 className="text-xl font-medium">Get in Touch</h2>

//               <div className="space-y-3 text-sm opacity-80">
//                 <p>📍 The Blewcoat School<br />23 Caxton Street<br />London SW1H 0PY</p>
//                 <p>📞 0203 176 2571</p>
//                 <p>✉️ info@studioashby.com</p>
//               </div>

//               <p className="text-xs opacity-60 pt-4">
//                 We usually respond within 24 hours on business days.
//               </p>
//             </div>
//           </FadeIn>

//           {/* RIGHT – FORM */}
//           <FadeIn delay={200}>
//             <form className="bg-white rounded-2xl p-10 shadow-sm space-y-10">
//               <div className="grid grid-cols-2 gap-8">
//                 <input
//                   placeholder="Your Name"
//                   className="border-b border-black/20 focus:outline-none py-2"
//                 />
//                 <input
//                   placeholder="Email Address"
//                   className="border-b border-black/20 focus:outline-none py-2"
//                 />
//                 <input
//                   placeholder="Phone (optional)"
//                   className="border-b border-black/20 focus:outline-none py-2"
//                 />
//                 <input
//                   placeholder="City / Address"
//                   className="border-b border-black/20 focus:outline-none py-2"
//                 />
//               </div>

//               <input
//                 placeholder="Subject"
//                 className="border-b border-black/20 focus:outline-none py-2 w-full"
//               />

//               <textarea
//                 placeholder="Tell us about your project..."
//                 rows={4}
//                 className="border-b border-black/20 focus:outline-none py-2 w-full resize-none"
//               />

//               <button
//                 type="submit"
//                 className="mt-6 bg-black text-white px-10 py-3 rounded-full text-sm hover:opacity-80 transition"
//               >
//                 Send Message
//               </button>
//             </form>
//           </FadeIn>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }



"use client";

import StudioNavbar from "@/components/layout/StudioNavbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="bg-[#6b3f2d] text-white">
      <StudioNavbar />

      {/* ================= SPLIT LAYOUT ================= */}
      <section className="min-h-screen grid grid-cols-2">

        {/* LEFT — IMAGE */}
        <div className="relative">
          <Image
            src="/images/contact.jpg" // 👈 add your contact image
            alt="Studio Ashby Contact"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* RIGHT — CONTENT */}
        <div className="px-20 pt-40 pb-24 text-sm leading-relaxed tracking-wide">

          {/* ADDRESS */}
          <div className="space-y-2 mb-12">
            <p className="opacity-60 tracking-widest">ADDRESS</p>
            <p>
              The Blewcoat School<br />
              23 Caxton Street<br />
              London<br />
              SW1H 0PY
            </p>
            <p className="mt-4 opacity-80">
              We're open Monday – Friday, 9:30am – 6pm
            </p>
          </div>

          {/* TELEPHONE */}
          <div className="space-y-2 mb-12">
            <p className="opacity-60 tracking-widest">TELEPHONE</p>
            <p>0203 176 2571</p>
          </div>

          {/* EMAILS */}
          <div className="space-y-8">

            <div>
              <p className="opacity-60 tracking-widest">
                GENERAL ENQUIRIES
              </p>
              <p>info@studioashby.com</p>
            </div>

            <div>
              <p className="opacity-60 tracking-widest">
                NEW BUSINESS ENQUIRIES
              </p>
              <p>workwithus@studioashby.com</p>
            </div>

            <div>
              <p className="opacity-60 tracking-widest">
                PRESS ENQUIRIES
              </p>
              <p>press@studioashby.com</p>
            </div>

            <div>
              <p className="opacity-60 tracking-widest">
                CAREERS
              </p>
              <p>careers@studioashby.com</p>
            </div>

            <div>
              <p className="opacity-60 tracking-widest">
                UNITED IN DESIGN
              </p>
              <p>hello@unitedindesign.com</p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
