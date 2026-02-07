import Image from "next/image";

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center px-6">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Designing Spaces <br /> That Inspire
          </h1>

          <p className="mt-6 text-gray-600 max-w-md">
            We create timeless interiors that blend functionality,
            aesthetics, and emotion.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-[500px]">
          <Image
            src="/images/hero.jpg"
            alt="Interior Design"
            fill
            className="object-cover rounded-lg"
            priority
          />
        </div>

      </div>
    </section>
  );
}
