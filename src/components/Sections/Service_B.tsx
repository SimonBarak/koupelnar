import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section id="realizace" className=" bg-yellow-200 text-black">
      <ImageGallery
        title="Realizace"
        images={[
          {
            src: "/images/gallery/r1.webp",
            alt: "Moderní návrh koupelny s velkoformátovým obkladem a sprchovým koutem",
          },

          {
            src: "/images/gallery/r2.webp",
            alt: "Venkovní schody u bytového domu",
          },
          {
            src: "/images/gallery/r4.webp",
            alt: "Detail kamenického rohu",
          },
        ]}
      />
    </section>
  );
}
