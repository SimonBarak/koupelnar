import Image from "next/image";

export default function Blog() {
  const posts = [
    {
      title: "From Concept to Production",
      description: "A detailed analysis of project implementation and results",
      image:
        "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/editor.jpg",
      aspectRatio: "16/9",
      tags: ["Web Development", "UX Design"],
      slug: "from-concept-to-production",
    },
    {
      title: "Stripe Implementation",
      description: "How we solved complex business challenges",
      image:
        "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744883870/stripe-a_wtk64r.png",
      aspectRatio: "16/9",
      tags: ["Mobile App", "UI Design"],
      slug: "stripe-implementation",
    },
  ];

  return (
    <div className="py-20 px-4 container mx-auto">
      <h1 className="text-2xl font-medium py-12 md:py-26 lg:py-32 text-center">
        Case Studies
      </h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <a
            href={`/casestudies/${post.slug}`}
            key={index}
            className="rounded-xl overflow-hidden border-2 border-gray-700 hover:opacity-80 transition-opacity"
          >
            <Image src={post.image} alt={post.title} width={800} height={450} />
            <div className="p-6">
              <h2 className="text-xl font-medium mb-2">{post.title}</h2>
              <p className="text-[--slate-11]">{post.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
