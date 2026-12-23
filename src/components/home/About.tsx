
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F5EFE7] px-6 py-24 text-[#30221C] lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 lg:gap-24">

        {/* About content */}
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-medium tracking-[0.35em] text-[#8B634B]">
            GET TO KNOW US
          </p>

          <h2 className="mb-7 font-heading text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
            A Place Where
            <br />
            Beauty Feels Personal.
          </h2>

          <p className="mb-5 text-sm leading-8 text-[#604333] sm:text-base">
            Welcome to Beauty Studio, a space created to celebrate
            individuality, confidence and self-expression.
          </p>

          <p className="mb-9 text-sm leading-8 text-[#604333] sm:text-base">
            We believe that beauty is more than appearance. It is
            about taking time for yourself, feeling confident and
            enjoying an experience designed around you.
          </p>

          <a
            href="#services"
            className="inline-flex items-center border border-[#604333] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#30221C] transition-colors hover:bg-[#604333] hover:text-[#F5EFE7]"
          >
            DISCOVER OUR SERVICES
          </a>
        </div>

        {/* About image */}
        <div className="relative h-[420px] w-full sm:h-[520px]">
          <Image
            src="/images/about.jpeg"
            alt="Inside the beauty salon"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

      </div>
    </section>
  );
}
