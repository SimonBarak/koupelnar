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
    <div className="w-full px-2 md:px-20 lg:px-36 py-6 md:py-12 xl:py-24">
      <section className="w-full max-w-6xl mx-auto">
        <div className="w-full flex items-center justify-between mb-8">
          <h2 className="text-xl md:text-2xl font-medium">{title}</h2>

          <div className="flex md:gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous images"
              className="w-11 h-11 flex items-center justify-center transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"
                />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              aria-label="Next images"
              className="w-11 h-11 flex items-center justify-center transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="flex gap-2 md:gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory px-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              className="relative flex-none w-[44%] md:w-[36%] lg:w-[26%] overflow-hidden snap-start"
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
