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
          <div className="pt-16 md:pt-24">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-4xl font-bold text-center">{post.title}</h1>
              {post.date && (
                <div className="text-center">
                  <div className="text-gray-500 dark:text-gray-400 mb-8">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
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
