import PostItem from "../postItem";

const posts = [
  {
    title: "Editor for Stable Diffusion",
    description:
      "One of the most notable achievements of our team at FCE is the development of an AI tool for the Audi design team. Over two years, we designed and built a tool based on the Stable Diffusion generative model.",
    tags: ["Stable Diffusion", "Svelte", "AWS"],

    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/editor.jpg",
  },
  {
    title: "Stimme.studio",
    description:
      "This project originated as my bachelor's thesis at the Technical University in Brno. It is a tool designed to generate audio from text using Azure audio models.",
    tags: ["Svelte", "Microsoft Azure", "React", "Next.js"],
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1741167305/loners/y1fkpslirsrqcentzayx.jpg",
    link: {
      text: "View landing page",
      url: "https://editor.loners.studio",
    },
  },
  {
    title: "Navigation Assistant",
    description:
      "I was part of a team specializing in voice assistants. We developed numerous prototypes that combined AI capabilities in navigation",
    tags: ["Mapbox", "LLMs", "OpenAi", "React"],
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/mapbox-2.jpg",
  },
];

export default function Examples() {
  return (
    <section id="casestudies">
      {/* <div className="border-t border-gray-700">
        <div className="container px-4 mx-auto py-14 md:py-20 w-full">
          <div className="text-2xl md:text-4xl font-medium">
            <span className="">Case Studies</span>
          </div>
        </div>
      </div> */}
      <div>
        {posts.map((post) => (
          <PostItem key={post.title} {...post} />
        ))}
      </div>
    </section>
  );
}
