import { getPostBySlug, getAllPostSlugs } from "@/lib/markdown";
import { notFound } from "next/navigation";

export type ParamsType = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return getAllPostSlugs();
}

export default async function PostPage(props: { params: ParamsType }) {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  return (
    <div className="container mx-auto px-4">
      <article className="prose prose-lg remove-prose-colors max-w-none">
        {post.title && (
          <div className="pt-16 md:pt-24 lg:pt-44">
            <div className="max-w-2xl mx-auto">
              <div className="pt-12">
                <h1 className="text-2xl md:text-4xl font-medium text-center mb-4 lg:mb-8">
                  {post.title}
                </h1>
              </div>
              {post.date && (
                <div className="text-center">
                  <div className="text-gray-500 dark:text-gray-400 mb-8">
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      year: "numeric",
                      month: "long",
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div
          className="mx-auto max-w-4xl"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </div>
  );
}
