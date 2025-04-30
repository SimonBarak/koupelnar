import MockupItemLg from "@/components/MockupItemLg";
import { allProjects } from "../../data/projects";

export default function Page() {
  return (
    <div className="py-20 px-4 container mx-auto">
      <h1 className="text-2xl font-medium py-12 md:py-26 lg:py-32 text-center">
        Projects
      </h1>
      <div className="">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-16">
          {allProjects.map((post) => (
            <a
              href={`/projects/${post.slug}`}
              key={post.id}
              className="flex flex-col relative"
            >
              <div className="flex justify-center items-center aspect-square ">
                <MockupItemLg size="sm" {...post} />
              </div>
              <div className="py-2 px-4 relative md:absolute bottom-0 left-0 right-0 z-10">
                <div className="flex justify-between">
                  <h2 className="font-medium">{post.title}</h2>
                  <span className="text-gray-500">{post.year}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
