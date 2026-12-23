
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[650px] items-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/images/background.jpeg"
        alt="Luxury beauty salon interior"
        fill
        priority
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs tracking-[0.4em] text-[#D0AA85]">
            YOUR BEAUTY DESTINATION
          </p>

          <h1 className="mb-6 font-heading text-5xl font-normal leading-tight text-[#F5EFE7] sm:text-6xl lg:text-7xl">
            Where Beauty
            <br />
            Meets Elegance.
          </h1>

          <p className="mb-9 max-w-lg text-sm leading-7 text-[#F5EFE7]/85 sm:text-base">
            Discover a space dedicated to beauty, confidence and
            self-care. Experience personalised treatments designed
            to make you feel your absolute best.
          </p>

          <a
            href="#booking"
            className="inline-flex items-center justify-center bg-[#B58B69] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#30221C] transition-colors hover:bg-[#F5EFE7]"
          >
            BOOK YOUR APPOINTMENT
          </a>
        </div>
      </div>
    </section>
  );
}
