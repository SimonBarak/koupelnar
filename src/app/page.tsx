import PostItem from "@/components/postItem";
import Intro from "@/components/Intro";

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
    title: "Navigation Assistant",
    description:
      "I was part of a team specializing in voice assistants. We developed numerous prototypes that combined AI capabilities in navigation",
    tags: ["Mapbox", "LLMs", "OpenAi", "React"],
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/mapbox-2.jpg",
  },
  {
    title: "Stimme.studio",
    description:
      "This project originated as my bachelor's thesis at the Technical University in Brno. It is a tool designed to generate audio from text using Azure audio models.",
    tags: ["Svelte", "Microsoft Azure", "React", "Next.js"],
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/stimme.jpg",
  },
];

export const metadata = {
  title: "Simon Barak",
  description: "Personal portfolio website",
};

export default function Home() {
  return (
    <div>
      <Intro />
      <div>
        {posts.map((post) => (
          <PostItem key={post.title} {...post} />
        ))}
      </div>
      {/* <div className="">
        <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start"></main>
      </div> */}
      <footer className="flex justify-center items-center h-96">
        <div className=" text-gray-400">Contact me at hi@simon-barak.link</div>
      </footer>
    </div>
  );
}
