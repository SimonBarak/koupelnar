import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section
      id="zastenky"
      className=" bg-yellow-50 text-black border-t-2 border-gray-200"
    >
      <ImageGallery
        title="Kuchyňské zástěny"
        images={[
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463875/koupelnar/b1.webp",
            alt: "Keramický obklad kuchyňské zástěny za kuchyňskou linkou v Ostravě-Porubě",
          },

          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463880/koupelnar/b15.webp",
            alt: "Detail keramického obkladu kuchyňské zástěny v Ostravě-Porubě",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463876/koupelnar/b2.webp",
            alt: "Obklad kuchyňské zástěny keramickými obklady v Havířově",
          },
          {
            src: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796463878/koupelnar/b4.webp",
            alt: "Detail kuchyňské zástěny z keramických obkladů v Havířově",
          },
        ]}
      />
    </section>
  );
}
