import CardA from "@/components/Cards/Card_A";

const services = [
  {
    title: "Full Stack Dev",
    description:
      "Building full-stack solutions with Next.js, industry standards for web applications.",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1739893511/loners/zav2fv3tk9xidqerrcai.webp",
  },
  {
    title: "Dashboard UI",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1739893511/loners/gbz7abybtchi7euxhanr.webp",
    description: "Stripe integration for secure and efficient transactions.",
  },
  {
    title: "Stripe Integration",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1739893511/loners/phcnwzlat6bkuthiwah3.webp",
    description:
      "Modern authentication is essential for creating user-friendly and secure online products.",
  },
];

export default function Services() {
  return (
    <section className="container px-4 mx-auto py-14 md:py-20 w-full text-left">
      <div className="my-20">
        <span className="text-4xl font-medium">Services</span>
        <span className="text-gray-600 text-4xl"> - Next.js, Stripe</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((service) => (
          <CardA
            key={service.title}
            title={service.title}
            description={service.description}
            image={service.image}
          />
        ))}
      </div>
    </section>
  );
}
