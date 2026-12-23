
const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#30221C] px-6 py-16 text-[#F5EFE7] lg:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main footer content */}
        <div className="grid gap-12 border-b border-[#604333] pb-12 md:grid-cols-3">

          {/* Salon branding */}
          <div>
            <p className="mb-3 text-xs tracking-[0.3em] text-[#B58B69]">
              LOGO HERE
            </p>

            <h2 className="mb-5 font-heading text-3xl">
              BEAUTY STUDIO NAME
            </h2>

            <p className="max-w-xs text-sm leading-7 text-[#F5EFE7]/70">
              A place dedicated to beauty, confidence and
              personalised self-care experiences.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs tracking-[0.2em] text-[#B58B69]">
              QUICK LINKS
            </h3>

            <div className="flex flex-col items-start gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#F5EFE7]/80 transition-colors hover:text-[#B58B69]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="mb-6 text-xs tracking-[0.2em] text-[#B58B69]">
              GET IN TOUCH
            </h3>

            <div className="flex flex-col gap-4 text-sm text-[#F5EFE7]/80">
              <p>SALON ADDRESS HERE</p>
              <p>SALON CONTACT NUMBER</p>
              <p>SALON EMAIL ADDRESS</p>
            </div>

            <div className="mt-7">
              <p className="mb-4 text-xs tracking-[0.2em] text-[#B58B69]">
                FOLLOW US
              </p>

              <div className="flex flex-col gap-3 text-sm text-[#F5EFE7]/80">
                <p>INSTAGRAM LINK HERE</p>
                <p>FACEBOOK LINK HERE</p>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-3 pt-7 text-xs text-[#F5EFE7]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 BEAUTY STUDIO NAME. ALL RIGHTS RESERVED.
          </p>

          <p>DESIGNED WITH CARE.</p>
        </div>

      </div>
    </footer>
  );
}
