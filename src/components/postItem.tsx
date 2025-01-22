import Image from "next/image";

interface PostItemProps {
  title?: string;
  description?: string;
  tags?: string[];
  image?: string;
}

const PostItem = ({ title, description, tags, image }: PostItemProps) => {
  return (
    <div className="flex flex-col md:flex-row min-h-[216px] sm:min-h-[241px] md:min-h-[353.5px] lg:min-h-[466px] xl:min-h-[578.5px] border-b first:border-t border-gray-700">
      {/* First column - takes full width on mobile, 2/3 on desktop */}
      <div className="w-full py-8 md:w-2/3 flex justify-center items-center md:border-r md:border-gray-700">
        {/* Project cover image */}
        <div
          className="mobile-mockup relative w-full sm:w-[300px] md:w-[450px] lg:w-[600px] xl:w-[750px] 
                        h-[150px] sm:h-[169px] md:h-[253px] lg:h-[338px] xl:h-[422px] 
                        bg-blue-500 rounded"
        >
          <div className="relative w-full h-full px-10  overflow-hidden rounded-xl md:rounded-3xl opacity-90">
            <Image
              src={image || ""}
              alt={`Project cover image, ${title}`}
              fill
              className="object-cover "
            />
          </div>
        </div>
      </div>

      {/* Second column - hidden on mobile, 1/3 on desktop */}
      <div className="md:w-1/3 ">
        <div className="px-6 py-8 lg:px-10 lg:py-16 xl:py-24">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-lg mb-8">
              {description}
              {/* One of the most notable achievements of our team at FCE is the
              development of an AI tool for the Audi design team. Over two
              years, we designed and built a tool based on the Stable Diffusion
              generative model. */}
            </p>
            <div className="flex flex-wrap gap-2">
              {tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-5 py-2 text-sm bg-foreground/10 rounded-lg bg-slate-800 font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostItem;
