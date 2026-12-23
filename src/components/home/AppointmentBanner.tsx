
export default function AppointmentBanner() {
  return (
    <section
      id="booking"
      className="bg-[#30221C] px-6 py-24 text-center text-[#F5EFE7] lg:py-32"
    >
      <div className="mx-auto max-w-3xl">

        <p className="mb-6 text-xs tracking-[0.4em] text-[#B58B69]">
          YOUR MOMENT STARTS HERE
        </p>

        <h2 className="mb-7 font-heading text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
          Make Time for Yourself.
        </h2>

        <p className="mx-auto mb-10 max-w-xl text-sm leading-8 text-[#F5EFE7]/80 sm:text-base">
          You deserve a moment to relax, refresh and feel your best.
          Let us help you make it happen.
        </p>

        <a
          href="#contact"
          className="inline-flex items-center justify-center bg-[#B58B69] px-9 py-4 text-xs font-medium tracking-[0.2em] text-[#30221C] transition-colors hover:bg-[#F5EFE7]"
        >
          GET IN TOUCH
        </a>

      </div>
    </section>
  );
}
