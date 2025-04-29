import Image from "next/image";
import { Box } from "@radix-ui/themes";

interface PostItemProps {
  aspectRatio: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: {
    text: string;
    url: string;
  };
}

const MockupItemSm = ({ title, image, aspectRatio }: PostItemProps) => {
  const dimensions = {
    "1/1": { width: 800, height: 800 },
    "16/9": { width: 1200, height: 675 },
    "4/3": { width: 1200, height: 900 },
    "3/4": { width: 900, height: 1200 },
    "9/16": { width: 675, height: 1200 },
    "1/2": { width: 800, height: 1600 },
  }[aspectRatio] || { width: 800, height: 800 };

  // if aspectRatio is "1/1" add padding: 10%
  const padding = aspectRatio === "1/1" ? "m-8 lg:m-16" : "";

  return (
    <Box
      className="flex items-center justify-center"
      style={{ aspectRatio: "1/1" }}
    >
      <div
        className={`bg-gray-500 rounded-lg border-2 border-gray-500 mockup-shadow ${padding}`}
      >
        <Image
          src={image || ""}
          alt={`Project cover image, ${title}`}
          width={dimensions.width}
          height={dimensions.height}
          className={`object-contain flex items-center justify-center rounded-lg`}
        />
      </div>
    </Box>
  );
};

export default MockupItemSm;
