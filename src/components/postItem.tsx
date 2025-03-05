import { Box, Text } from "@radix-ui/themes";
import Image from "next/image";

interface PostItemProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: {
    text: string;
    url: string;
  };
}

const PostItem = ({ title, description, tags, image, link }: PostItemProps) => {
  return (
    <div className="flex flex-col md:flex-row min-h-[216px] sm:min-h-[241px] md:min-h-[353.5px] lg:min-h-[466px] xl:min-h-[578.5px] border-b first:border-t border-gray-700">
      {/* First column - takes full width on mobile, 2/3 on desktop */}
      <div className="w-full py-8 md:w-2/3 flex justify-center items-center md:border-r md:border-gray-700">
        {/* Project cover image */}
        <div className="ipad-mockup">
          <div className="ipad-mockup-glass relative w-full h-full px-10 overflow-hidden opacity-90 ">
            <Image
              src={image || ""}
              alt={`Project cover image, ${title}`}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Second column - hidden on mobile, 1/3 on desktop */}
      <div className="md:w-1/3 ">
        <div className="px-6 py-8 lg:px-10 lg:py-16 xl:py-24">
          <div className="mb-8">
            <Box>
              <Text as="div" size="7" weight="medium" className="mb-4">
                {title}
              </Text>
              <Text as="div" size="3" color="gray">
                {description}
              </Text>
              {link && (
                <div className="mt-4">
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    <Text as="div" size="3" color="blue">
                      {link.text}
                    </Text>
                  </a>
                </div>
              )}
            </Box>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="px-5 py-2 text-sm font-medium rounded-xl bg-gray-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostItem;
