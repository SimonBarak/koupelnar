"use client";

import { useRef } from "react";

type ImageGalleryProps = {
  title?: string;
  images?: {
    src: string;
    alt?: string;
  }[];
};

const defaultImages = [
  { src: "/images/gallery/image-01.jpg", alt: "Bathroom 1" },
  { src: "/images/gallery/image-02.jpg", alt: "Bathroom 2" },
  { src: "/images/gallery/image-03.jpg", alt: "Bathroom 3" },
];

export default function ImageGallery({
  title = "Realizace",
  images = defaultImages,
}: ImageGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!galleryRef.current) return;

    galleryRef.current.scrollBy({
      left:
        direction === "left"
          ? -galleryRef.current.clientWidth * 0.8
          : galleryRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <div className="container px-4 md:px-36 mx-auto py-6 md:py-12 xl:md:py-24 w-full text-left ">
      <section className="w-full">
        <div className="w-full mx-auto flex items-center justify-between mb-8">
          <h2 className="text-xl md:text-2xl font-medium">{title}</h2>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous images"
              className="w-11 h-11 flex items-center justify-center transition"
            >
              ←
            </button>

            <button
              onClick={() => scroll("right")}
              aria-label="Next images"
              className="w-11 h-11 flex items-center justify-center transition"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory px-4 md:px-[max(1rem,calc((100vw-72rem)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              className="relative flex-none w-[85%] sm:w-[65%] lg:w-[48%] aspect-[2/3] overflow-hidden snap-start"
            >
              <img
                src={image.src}
                alt={image.alt ?? `${title} ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
