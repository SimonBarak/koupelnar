import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section className="bg-yellow-200 text-black" id="navrhy">
      <div>
        <ImageGallery
          title="Návrhy"
          images={[
            {
              src: "/images/gallery/n1.webp",
              alt: "Koupelana, Ostrava Poruba",
            },

            {
              src: "/images/gallery/n5.webp",
              alt: "Koupelana, Havířov",
            },
            {
              src: "/images/gallery/n2.webp",
              alt: "Koupelana, Ostrava Poruba",
            },
          ]}
        />
      </div>
    </section>
  );
}
