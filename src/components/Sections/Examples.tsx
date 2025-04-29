import { heroProjects } from "@/data/projects";
import PostItem from "../postItem";
import { AnchorButton } from "../Buttons/AnchorButton";

export default function Examples() {
  return (
    <section id="casestudies" className="">
      <div>
        {heroProjects.map((post) => (
          <PostItem key={post.title} {...post} />
        ))}
      </div>
      <div className="flex justify-center py-36">
        {/* <a
          href="/projects"
          className="flex justify-center items-center gap-2 text-blue-500 hover:text-blue-600"
        >
          <div className="text-xl md:text-2xl">All projects</div>
          <Image src="/ico/icon-arrow.svg" alt="arrow" width={24} height={24} />
        </a> */}
        <AnchorButton size="large" href="/projects">
          View all projects
        </AnchorButton>
      </div>
    </section>
  );
}
