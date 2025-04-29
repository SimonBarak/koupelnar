import { getBlogPostBySlug } from "@/lib/markdown";
import { notFound } from "next/navigation";

interface Props {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 lg:px-20 py-20 max-w-7xl">
      <article className="prose prose-lg dark:prose-invert max-w-none">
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

        <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      </article>
    </div>
  );
}
