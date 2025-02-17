import Image from "next/image";

interface IpadMockupProps {
  image?: string;
  title?: string;
}

const IpadMockup = ({ image, title }: IpadMockupProps) => {
  return (
    <div className="w-full py-8 md:w-2/3 flex justify-center items-center md:border-r md:border-gray-700">
      {/* Project cover image */}
      <div className="ipad-mockup">
        <div className="relative w-full h-full px-10 overflow-hidden opacity-90 rounded-xl md:rounded-3xl">
          <Image
            src={image || ""}
            alt={`Project cover image, ${title}`}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default IpadMockup;
