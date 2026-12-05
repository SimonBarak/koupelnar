import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      className="bg-yellow-50 text-black border-t-2 border-gray-200"
      id="navrhy"
    >
      <div>
        <ImageGallery
          title="Návrhy koupelen a 3D vizualizace"
          images={[
            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463890/koupelnar/e0.webp",
              alt: "3D návrh moderní koupelny na míru před realizací obkladů a dlažby",
            },

            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463891/koupelnar/e1.webp",
              alt: "3D vizualizace koupelny s moderními keramickými obklady a dlažbou",
            },
            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463893/koupelnar/e2.webp",
              alt: "Návrh koupelny na míru s moderním designem a velkoformátovými obklady",
            },
            {
              src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463914/koupelnar/n3.webp",
              alt: "3D návrh koupelny s rozmístěním obkladů, dlažby a koupelnového vybavení",
            },
          ]}
        />
      </div>
    </section>
  );
}
