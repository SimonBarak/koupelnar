import Image from "next/image";
import { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  icon?: {
    src: string;
    alt: string;
  };
  type: "main" | "secondary";
  children: ReactNode;
}

export const Button = ({
  href,
  onClick,
  icon,
  children,
  type = "main",
}: ButtonProps) => {
  const baseClasses =
    "inline-flex cursor-pointer border-2 items-center rounded-lg py-4 px-6 ml-2 mb-2";
  const mainType = "border-gray-7 bg-blue-9";
  const secondaryType = "border-gray-7 hover:border-blue-7 hover:bg-gray-3";

  const styleClasses =
    type === "main"
      ? `${baseClasses} ${mainType}`
      : `${baseClasses} ${secondaryType}`;

  const content = (
    <>
      {icon && (
        <Image
          className="w-6 h-6 rounded-full mr-2"
          src={icon.src}
          alt={icon.alt}
          width={24}
          height={24}
        />
      )}
      <span className="leading-none">{children}</span>
    </>
  );

  if (href) {
    return (
      <a className={styleClasses} href={href}>
        {content}
      </a>
    );
  }

  return (
    <button className={styleClasses} onClick={onClick}>
      {content}
    </button>
  );
};
