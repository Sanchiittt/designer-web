"use client";

import StudioNavbar from "@/components/layout/StudioNavbar";
import AboutRow from "@/components/about/AboutRow";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <StudioNavbar />

      {/* ROW 1 – TEXT | IMAGE */}
      {/* <AboutRow
        leftType="text"
        rightType="image"
        bgLeft="bg-[#8b3a2b]"
        bgRight="bg-[#f2eee8]"
        imageSrc="/images/about/1.jpg"
        leftContent={
          <>
            <p className="uppercase tracking-widest text-xs mb-6">
              About Us
            </p>
            <p>
              Studio Ashby is an interior design and interior architecture
              studio known for crafting spaces with unique identities…
            </p>
          </>
        }
      /> */}



{/* ROW 1 – TEXT | FULL IMAGE */}
<AboutRow
  leftType="text"
  rightType="image"
  bgLeft="bg-[#8b3a2b]"
  bgRight="bg-transparent"
  imageSrc="/images/about/1.jpg"
  fullImage
  leftContent={
    <>
      <p className="uppercase tracking-widest text-xs mb-6">
        About Us
      </p>
      <p>
        Studio Ashby is an interior design and interior architecture
        studio known for crafting spaces with unique identities,
        blending authenticity, timeless elegance, and an eclectic
        sense of style.
      </p>
    </>
  }
/>



      {/* ROW 2 – IMAGE | TEXT */}
      <AboutRow
        leftType="image"
        rightType="text"
        bgLeft="bg-[#f2eee8]"
        bgRight="bg-[#8b3a2b]"
        imageSrc="/images/about/2.jpg"
        rightContent={
          <>
            <p className="uppercase tracking-widest text-xs mb-6">
              Awards & Accolades
            </p>
            <p>Elle Deco International A-List, 2026</p>
            <p>AD100 Germany, 2026</p>
            <p>House & Garden Top 100</p>
          </>
        }
      />

      {/* ROW 3 – TEXT | IMAGE */}
      <AboutRow
        leftType="text"
        rightType="image"
        bgLeft="bg-[#6c6b2b]"
        bgRight="bg-[#f2eee8]"
        imageSrc="/images/about/3.jpg"
        leftContent={
          <>
            <h3 className="font-cormorant text-2xl mb-8">
              The Blewcoat School
            </h3>
            <p>
              A stone’s throw from St James’s Park, the Grade I listed
              Blewcoat School is home to Studio Ashby…
            </p>
          </>
        }
      />

      {/* ROW 4 – IMAGE | TEXT */}
      <AboutRow
        leftType="image"
        rightType="text"
        bgLeft="bg-[#f2eee8]"
        bgRight="bg-[#5a3a2d]"
        imageSrc="/images/about/4.jpg"
        rightContent={
          <>
            <h3 className="font-cormorant text-2xl mb-4">
              Sophie Ashby
            </h3>
            <p>Founder & Creative Director</p>
          </>
        }
      />

      {/* ROW 5 – TEXT | IMAGE */}
      <AboutRow
        leftType="text"
        rightType="image"
        bgLeft="bg-[#4453a0]"
        bgRight="bg-[#f2eee8]"
        imageSrc="/images/about/5.jpg"
        leftContent={
          <>
            <h3 className="font-cormorant text-2xl mb-4">
              Fiona Blanchot
            </h3>
            <p>Partner</p>
          </>
        }
      />

      {/* ROW 6 – TEXT | TEXT (NO IMAGE) */}
      <AboutRow
        leftType="text"
        rightType="text"
        bgLeft="bg-[#5a3a2d]"
        bgRight="bg-[#6c6b2b]"
        leftContent={
          <>
            <h3 className="uppercase text-xs tracking-widest mb-6">
              The Team
            </h3>
            <p>
              We are a dynamic group of experienced designers…
            </p>
          </>
        }
        rightContent={
          <>
            <p>Sophie Ashby — Founder</p>
            <p>Fiona Blanchot — Partner</p>
            <p>Nicola Koller — Partner</p>
            <p>Mark Williams — Associate Director</p>
          </>
        }
      />

      {/* ROW 7 – IMAGE | TEXT */}
      <AboutRow
        leftType="image"
        rightType="text"
        bgLeft="bg-[#f2eee8]"
        bgRight="bg-[#4453a0]"
        imageSrc="/images/about/7.jpg"
        rightContent={
          <>
            <h3 className="font-cormorant text-2xl mb-6">
              United in Design
            </h3>
            <p>
              United in Design is a charitable organisation founded to
              address the lack of diversity in the UK design industry.
            </p>
          </>
        }
      />
      <Footer />

    </main>
  );
}
