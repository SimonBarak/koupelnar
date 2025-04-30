import MockupItemLg from "./MockupItemLg";

interface PostItemProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: {
    text: string;
    url: string;
  };
  slug: string;
  aspectRatio: string;
}

const PostItem = ({
  title,
  description,
  tags,
  image,
  link,
  slug,
  aspectRatio,
}: PostItemProps) => {
  return (
    <div className="flex flex-col md:flex-row min-h-[216px] sm:min-h-[241px] md:min-h-[353.5px] lg:min-h-[466px] xl:min-h-[578.5px] border-b first:border-t border-gray-700">
      {/* First column - takes full width on mobile, 2/3 on desktop */}
      <div className="w-full py-8 md:w-2/3 flex justify-center items-center md:border-r md:border-gray-700">
        <div className="p-5">
          <a className="block w-full max-w-[700px] " href={`/projects/${slug}`}>
            <MockupItemLg
              size="lg"
              title={title}
              image={image}
              aspectRatio={aspectRatio}
            />
          </a>
        </div>
      </div>
      {/* 
        <div className="ipad-mockup">
          <div className="ipad-mockup-glass relative w-full h-full overflow-hidden opacity-90">
            <a className="block w-full h-full" href={`/projects/${slug}`}>
              <Image
                src={image || ""}
                alt={`Project cover image, ${title}`}
                fill
                className="object-cover"
              />
            </a>
          </div>
        </div>
      </div> */}

      {/* Second column - hidden on mobile, 1/3 on desktop */}
      <div className="md:w-1/3 ">
        <div className="px-6 py-8 lg:px-10 lg:py-16">
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-5 py-2 text-xs font-medium rounded-xl bg-gray-900 text-gray-100 dark:bg-gray-10 dark:text-gray-11"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="mb-8">
            <div>
              <h1 className="text-2xl font-medium mb-4">{title}</h1>
              <div className="mb-4">
                <p className="text-base">{description}</p>
              </div>
              <div className="mt-4">
                <a href={"/"} target="_blank" rel="noopener noreferrer">
                  <p className="text-base text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                    View project
                  </p>
                </a>
              </div>
              {link && (
                <div className="mt-4">
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    <p className="text-base text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                      {link.text}
                    </p>
                  </a>
                </div>
              )}
            </div>
          </div>
          {/* <div className="flex flex-wrap gap-2">
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="px-5 py-2 text-xs font-medium rounded-xl bg-gray-900"
              >
                {tag}
              </span>
            ))}
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default PostItem;
