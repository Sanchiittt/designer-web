// import Image from "next/image";

// export default function ProjectGallery({
//   hero,
//   images,
//   title,
// }: {
//   hero: string;
//   images: string[];
//   title: string;
// }) {
//   return (
//     <section className="pt-32 space-y-px bg-white">

//       {/* ROW 1 — BIG */}
//       <div className="relative h-[90vh]">
//         <Image src={hero} alt={title} fill className="object-cover" />
//         <div className="absolute bottom-10 left-10 text-white tracking-widest text-sm">
//           {title}
//         </div>
//       </div>

//       {/* ROW 2 — 2 */}
//       <div className="grid grid-cols-2 gap-px">
//         {images.slice(0, 2).map((img, i) => (
//           <Image key={i} src={img} alt="" width={1200} height={900} />
//         ))}
//       </div>

//       {/* ROW 3 — BIG */}
//       <Image src={images[2]} alt="" width={2400} height={1200} />

//       {/* ROW 4 — 2 */}
//       <div className="grid grid-cols-2 gap-px">
//         {images.slice(3, 5).map((img, i) => (
//           <Image key={i} src={img} alt="" width={1200} height={900} />
//         ))}
//       </div>

//       {/* ROW 5 — 2 */}
//       <div className="grid grid-cols-2 gap-px">
//         {images.slice(5, 7).map((img, i) => (
//           <Image key={i} src={img} alt="" width={1200} height={900} />
//         ))}
//       </div>

//       {/* ROW 6 — BIG */}
//       <Image src={images[7]} alt="" width={2400} height={1200} />

//       {/* ROW 7 — 2 */}
//       <div className="grid grid-cols-2 gap-px">
//         {images.slice(8, 10).map((img, i) => (
//           <Image key={i} src={img} alt="" width={1200} height={900} />
//         ))}
//       </div>

//       {/* ROW 8 — 2 */}
//       <div className="grid grid-cols-2 gap-px">
//         {images.slice(10, 12).map((img, i) => (
//           <Image key={i} src={img} alt="" width={1200} height={900} />
//         ))}
//       </div>

//     </section>
//   );
// }



import Image from "next/image";

export default function ProjectGallery({
  hero,
  images,
  title,
}: {
  hero: string;
  images: string[];
  title: string;
}) {
  return (
    <section className="pt-32 space-y-4 bg-[#f6f1eb]">

      {/* ROW 1 — BIG HERO */}
      <div className="relative h-[90vh]">
        <Image
          src={hero}
          alt={title}
          fill
          className="object-cover"
          priority
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/30 z-10" />

        {/* TITLE */}
        <div className="absolute bottom-10 left-10 z-20 text-white tracking-widest text-sm">
          {title}
        </div>
      </div>

      {/* ROW 2 — 2 IMAGES */}
      <div className="grid grid-cols-2 gap-[8px]">
        {images.slice(0, 2).map((img, i) => (
          <Image
            key={i}
            src={img}
            alt=""
            width={1200}
            height={900}
            className="w-full h-auto object-cover"
          />
        ))}
      </div>

      {/* ROW 3 — BIG */}
      <Image
        src={images[2]}
        alt=""
        width={2400}
        height={1200}
        className="w-full h-auto object-cover"
      />

      {/* ROW 4 — 2 */}
      <div className="grid grid-cols-2 gap-[8px]">
        {images.slice(3, 5).map((img, i) => (
          <Image
            key={i}
            src={img}
            alt=""
            width={1200}
            height={900}
            className="w-full h-auto object-cover"
          />
        ))}
      </div>

      {/* ROW 5 — 2 */}
      <div className="grid grid-cols-2 gap-[8px]">
        {images.slice(5, 7).map((img, i) => (
          <Image
            key={i}
            src={img}
            alt=""
            width={1200}
            height={900}
            className="w-full h-auto object-cover"
          />
        ))}
      </div>

      {/* ROW 6 — BIG */}
      <Image
        src={images[7]}
        alt=""
        width={2400}
        height={1200}
        className="w-full h-auto object-cover"
      />

      {/* ROW 7 — 2 */}
      <div className="grid grid-cols-2 gap-[8px]">
        {images.slice(8, 10).map((img, i) => (
          <Image
            key={i}
            src={img}
            alt=""
            width={1200}
            height={900}
            className="w-full h-auto object-cover"
          />
        ))}
      </div>

      {/* ROW 8 — 2 */}
      <div className="grid grid-cols-2 gap-[8px]">
        {images.slice(10, 12).map((img, i) => (
          <Image
            key={i}
            src={img}
            alt=""
            width={1200}
            height={900}
            className="w-full h-auto object-cover"
          />
        ))}
      </div>

    </section>
  );
}
