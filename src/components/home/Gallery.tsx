
import { ImagePlus } from "lucide-react";

const galleryItems = [
  { id: 1, label: "ADD YOUR PHOTO HERE" },
  { id: 2, label: "ADD YOUR PHOTO HERE" },
  { id: 3, label: "ADD YOUR PHOTO HERE" },
  { id: 4, label: "ADD YOUR PHOTO HERE" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#F5EFE7] px-6 py-24 text-[#30221C] lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Gallery heading */}
        <div className="mb-14 text-center">
          <p className="mb-5 text-xs tracking-[0.35em] text-[#8B634B]">
            A GLIMPSE INTO OUR WORLD
          </p>

          <h2 className="font-heading text-4xl font-normal sm:text-5xl lg:text-6xl">
            Our Gallery
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#604333]">
            Explore our space, our work and the little details
            that make every visit special.
          </p>
        </div>

        {/* Gallery placeholders */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="flex aspect-square flex-col items-center justify-center gap-4 border border-dashed border-[#B58B69] bg-[#EDE3D8] transition-colors hover:bg-[#E5D7C9]"
            >
              <ImagePlus
                size={32}
                strokeWidth={1}
                className="text-[#8B634B]"
              />

              <span className="text-center text-[10px] tracking-[0.15em] text-[#604333] sm:text-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
