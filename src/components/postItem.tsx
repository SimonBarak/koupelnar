import MockupItemLg from "./MockupItem";

interface PostItemProps {
  title: string;
  description: string;
  shortdescription: string;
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
  tags,
  image,
  link,
  slug,
  aspectRatio,
  shortdescription,
}: PostItemProps) => {
  return (
    <div className="flex flex-col md:flex-row min-h-[216px] sm:min-h-[241px] md:min-h-[353.5px] lg:min-h-[466px] xl:min-h-[578.5px] border-b-2 first:border-t-2  border-gray-88">
      {/* First column - takes full width on mobile, 2/3 on desktop */}
      <div className="w-full md:w-2/3 flex justify-center items-center md:border-r-2 border-gray-88">
        <div className="px-5 py-8 md:px-10 md:py-16 lg:px-14 lg:py-20">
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

      {/* Second column - hidden on mobile, 1/3 on desktop */}
      <div className="md:w-1/3">
        <div className="px-5 py-8 md:px-10 md:py-20 lg:px-10 lg:py-20 lx:px-14 lx:py-20 max-w-xl">
          <div className="mb-8">
            <div>
              <h1 className="text-2xl font-medium mb-4">{title}</h1>
              <div className="">
                <p className="text-base">{shortdescription}</p>
              </div>
              {link && (
                <div className="mt-8">
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    <p className="text-base text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                      {link.text}
                    </p>
                  </a>
                </div>
              )}
            </div>
          </div>
          <div className="">
            <div className="flex flex-wrap gap-2">
              {tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-5 py-2 text-xs font-medium rounded-xl cbg-4"
                >
                  {tag}
                </span>
              ))}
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
