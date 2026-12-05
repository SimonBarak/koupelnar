import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section id="realizace" className=" bg-yellow-50 text-black">
      <ImageGallery
        title="Koupelny"
        images={[
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463903/koupelnar/k1.webp",
            alt: "Moderní návrh koupelny s velkoformátovým obkladem a sprchovým koutem",
          },

          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463905/koupelnar/k2.webp",
            alt: "Venkovní schody u bytového domu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463906/koupelnar/k3.webp",
            alt: "Detail kamenického rohu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796464747/koupelnar/k4.webp",
            alt: "Detail kamenického rohu",
          },
        ]}
      />
    </section>
  );
}
