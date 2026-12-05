import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      id="realizace"
      className=" bg-yellow-50 text-black py-6 md:py-12 xl:py-24"
    >
      <ImageGallery
        title="Koupelny"
        images={[
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463903/koupelnar/k1.webp",
            alt: "Realizace moderní koupelny – pokládka velkoformátové dlažby a obkladů, obkladačské práce",
          },

          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463905/koupelnar/k2.webp",
            alt: "Obložený sprchový kout s nikou a precizně provedenými kamenickými rohy",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463906/koupelnar/k3.webp",
            alt: "Detail obložení vany keramickými obklady – profesionální realizace koupelny",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796464747/koupelnar/k4.webp",
            alt: "Skrytá servisní dvířka v koupelně elegantně zabudovaná do keramického obkladu",
          },
        ]}
      />
    </section>
  );
}
