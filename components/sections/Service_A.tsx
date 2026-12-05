import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      className="bg-yellow-50 text-black border-t-2 border-gray-200"
      id="navrhy"
    >
      <div>
        <ImageGallery
          title="Návrhy"
          images={[
            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463890/koupelnar/e0.webp",
              alt: "Koupelana, Ostrava Poruba",
            },

            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463891/koupelnar/e1.webp",
              alt: "Koupelana, Havířov",
            },
            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463893/koupelnar/e2.webp",
              alt: "Koupelana, Ostrava Poruba",
            },
            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463914/koupelnar/n3.webp",
              alt: "Koupelana, Ostrava Poruba",
            },
          ]}
        />
      </div>
    </section>
  );
}
