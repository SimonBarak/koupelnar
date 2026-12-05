import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      id="realizace"
      className=" bg-yellow-50 text-black border-t-2 border-gray-200"
    >
      <ImageGallery
        title="Dlažby"
        images={[
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463901/koupelnar/e6.webp",
            alt: "Moderní návrh koupelny s velkoformátovým obkladem a sprchovým koutem",
          },

          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463898/koupelnar/e4.webp",
            alt: "Venkovní schody u bytového domu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463886/koupelnar/d3.webp",
            alt: "Detail kamenického rohu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463888/koupelnar/d4.webp",
            alt: "Detail kamenického rohu",
          },
        ]}
      />
    </section>
  );
}
