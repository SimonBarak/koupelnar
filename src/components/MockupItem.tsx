import Image from "next/image";

interface PostItemProps {
  size: "sm" | "lg";
  aspectRatio: string;
  title: string;
  image: string;
  link?: {
    text: string;
    url: string;
  };
}

const MockupItemLg = ({ title, image, aspectRatio, size }: PostItemProps) => {
  const dimensions = {
    "1/1": { width: 800, height: 800 },
    "16/9": { width: 1200, height: 675 },
    "4/3": { width: 1000, height: 900 },
    "3/4": { width: 900, height: 1200 },
    "9/16": { width: 675, height: 1200 },
    "1/2": { width: 800, height: 1600 },
  }[aspectRatio] || { width: 800, height: 800 };

  //const padding = aspectRatio === "1/1" ? "m-8 lg:m-16" : "";
  const roundedClass = size === "sm" ? "mockup-rounded" : "mockup-rounded-xl";
  const glassClass = size === "sm" ? "glass" : "glass-xl";
  const shadowClass = size === "sm" ? "mockup-shadow" : "mockup-shadow-lg";

  // add padding based on aspect ratio and size
  const padding =
    size === "sm" ? (aspectRatio === "1/1" ? "p-8 lg:p-16" : "") : "";

  return (
    <div className="flex justify-center">
      <div className={`${padding}`}>
        <div
          className={`relative justify-center items-center bg-gray-600 ${shadowClass} ${glassClass} ${roundedClass}`}
        >
          <div
            className={`bg-gray-500 border-2 border-gray-600 mx-auto ${roundedClass}`}
          >
            <Image
              src={image || ""}
              alt={`Project cover image, ${title}`}
              width={dimensions.width}
              height={dimensions.height}
              className={`object-contain items-center justify-center ${roundedClass}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockupItemLg;
