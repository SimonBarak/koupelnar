import ImageGallery from "./ImageGallery";

export default function Services() {
  return (
    <section className="container px-4 mx-auto py-6 w-full text-left">
      <div>
        <ImageGallery
          title="Koupelny"
          images={[
            { src: "/images/gallery/image-01.jpg", alt: "Moderní koupelna" },
            {
              src: "/images/gallery/image-02.jpg",
              alt: "Minimalistická koupelna",
            },
          ]}
        />
      </div>
    </section>
  );
}
