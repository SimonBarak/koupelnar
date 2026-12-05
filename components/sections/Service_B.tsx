import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      id="dlazby"
      className=" bg-yellow-50 text-black border-t-2 border-gray-200"
    >
      <ImageGallery
        title="Dlažby"
        images={[
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463901/koupelnar/e6.webp",
            alt: "Pokládka keramické dlažby v obchodním domě v Hnojníku",
          },

          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463898/koupelnar/e4.webp",
            alt: "Obložení venkovních schodů keramickou dlažbou u rodinného domu v Domaslavicích",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463886/koupelnar/d3.webp",
            alt: "Pokládka keramické dlažby v technické místnosti rodinného domu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463888/koupelnar/d4.webp",
            alt: "Realizace spádované dlažby ve sprchovém koutě typu walk-in",
          },
        ]}
      />
    </section>
  );
}
