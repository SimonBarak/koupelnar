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
        <AnchorButton size="large" href="/projects">
          View all projects
        </AnchorButton>
      </div>
    </section>
  );
}
