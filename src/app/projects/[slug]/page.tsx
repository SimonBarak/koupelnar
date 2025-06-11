import { allProjects } from "@/data/projects";
import { notFound } from "next/navigation";
import MockupItemLg from "@/components/MockupItem";
import Contact from "@/components/Sections/Contact";
import { AnchorButton } from "@/components/Buttons/AnchorButton";

export type ParamsType = Promise<{ slug: string }>;

export default async function ProjectPage(props: { params: ParamsType }) {
  const { slug } = await props.params;
  const post = allProjects.find((project) => project.slug === slug);

  if (!post) {
    return notFound();
  }

  return (
    <div className="container mx-auto px-4 lg:px-40 py-20 max-w-7xl">
      <div className="pt-16">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-medium text-center mb-4 lg:mb-8">
            {post.title}
          </h1>
          <div className="text-center">
            <div className="text-gray-500 dark:text-gray-400 mb-8 lg:mb-20">
              {post.year}
            </div>
          </div>
        </div>
      </div>
      <div>
        <MockupItemLg {...post} size="lg" />
      </div>
      <div className="mt-16">
        <div className="max-w-2xl mx-auto">
          <p className="text-lg md:text-xl">{post.description}</p>
        </div>
      </div>
      <div className="flex justify-center py-36">
        <AnchorButton size="large" href="/projects">
          View all projects
        </AnchorButton>
      </div>

      <section className="py-20">
        <Contact />
      </section>
    </div>
  );
}
