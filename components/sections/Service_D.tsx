import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      id="realizace"
      className=" bg-yellow-50 text-black border-t-2 border-gray-200"
    >
      <ImageGallery
        title="Zástěnky"
        images={[
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463875/koupelnar/b1.webp",
            alt: "Moderní návrh koupelny s velkoformátovým obkladem a sprchovým koutem",
          },

          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463880/koupelnar/b15.webp",
            alt: "Venkovní schody u bytového domu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463876/koupelnar/b2.webp",
            alt: "Detail kamenického rohu",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463878/koupelnar/b4.webp",
            alt: "Detail kamenického rohu",
          },
        ]}
      />
    </section>
  );
}
