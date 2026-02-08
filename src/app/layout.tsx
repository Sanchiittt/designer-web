// import "./globals.css";
// import { Playfair_Display, Inter } from "next/font/google";

// const playfair = Playfair_Display({
//   subsets: ["latin"],
//   variable: "--font-playfair",
// });

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
//       <body className="bg-[#f6f5f2] text-[#1c1c1c] font-inter">
//         {children}
//       </body>
//     </html>
//   );
// }

// import type { ReactNode } from "react";
// import "./globals.css";
// import { Cormorant_Garamond, Inter } from "next/font/google";

// const cormorant = Cormorant_Garamond({
//   subsets: ["latin"],
//   weight: ["300"],
//   variable: "--font-cormorant",
// });

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// export default function RootLayout({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   return (
//     <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
//       <body className="bg-black text-white">
//   <div className="page-wrapper">
//     {children}
//   </div>
// </body>

//     </html>
//   );
// }




import type { ReactNode } from "react";
import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        {/* Page transition wrapper */}
        <div className="page-wrapper transition-opacity duration-500 ease-in-out">
          {children}
        </div>
      </body>
    </html>
  );
}
