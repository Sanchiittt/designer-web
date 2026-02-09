import Image from "next/image";
import StudioNavbar from "@/components/layout/StudioNavbar";

export default function CareersPage() {
  return (
    <main className="h-screen overflow-hidden">
      {/* NAVBAR OVER IMAGE */}
      <StudioNavbar />

      {/* SPLIT LAYOUT */}
      <section className="flex h-screen">
        {/* LEFT PANEL */}
        <div className="w-1/2 bg-[#8f3b23] text-white px-20 flex items-center">
          <div className="max-w-md text-sm leading-relaxed">
            <p className="mb-6">
              Studio Ashby are currently recruiting:
            </p>

            <ul className="space-y-4 underline">
              <li className="cursor-pointer">
                Senior Interior Designer
              </li>
              <li className="cursor-pointer">
                Middleweight Interior Designer
              </li>
            </ul>

            <p className="mt-8">
              If you would like to send a speculative application,
              please email your CV, a cover note and portfolio (if applicable)
              to{" "}
              <a
                href="mailto:careers@studioashby.com"
                className="underline"
              >
                careers@studioashby.com
              </a>{" "}
              citing the job title in the subject line.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-1/2 relative">
          <Image
            src="/images/careers.jpg" // <-- your image
            alt="Studio Ashby Careers"
            fill
            priority
            className="object-cover"
          />
        </div>
      </section>
    </main>
  );
}
