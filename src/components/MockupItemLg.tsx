import Image from "next/image";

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

const MockupItemLg = ({ title, image, aspectRatio }: PostItemProps) => {
  const dimensions = {
    "1/1": { width: 800, height: 800 },
    "16/9": { width: 1200, height: 675 },
    "4/3": { width: 1200, height: 900 },
    "3/4": { width: 900, height: 1200 },
    "9/16": { width: 675, height: 1200 },
    "1/2": { width: 800, height: 1600 },
  }[aspectRatio] || { width: 800, height: 800 };

  return (
    <div className="flex">
      <div
        className={`bg-gray-500 border-2 border-gray-500 mx-auto mockup-rounded-xl`}
      >
        <Image
          src={image || ""}
          alt={`Project cover image, ${title}`}
          width={dimensions.width}
          height={dimensions.height}
          className={`object-contain flex items-center justify-center mockup-rounded-xl`}
        />
      </div>
    </div>
  );
};

export default MockupItemLg;
