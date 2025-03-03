import Image from "next/image";

export default function ContactButtons() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline">
        <a
          className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-700 hover:bg-gray-900 items-center rounded-lg py-2 px-4 ml-2 mb-2"
          href="https://www.linkedin.com/in/simon-barak/"
        >
          <Image
            alt="LinkedIn Icon"
            loading="lazy"
            width="24"
            height="24"
            decoding="async"
            data-nimg="1"
            className="w-6 h-6 rounded-full mr-2"
            style={{ color: "transparent" }}
            src="/ico/icon-linkedin.svg"
          />
          <div>
            <div className="leading-none">LinkedIn</div>
          </div>
        </a>
        <a
          className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-700 hover:bg-gray-900 items-center rounded-lg py-2 px-4 ml-2 mb-2"
          href="https://github.com/simonbarak"
        >
          <Image
            alt="GitHub Icon"
            loading="lazy"
            width="24"
            height="24"
            decoding="async"
            data-nimg="1"
            className="w-6 h-6 rounded-full mr-2"
            style={{ color: "transparent" }}
            src="/ico/icon-github.svg"
          />
          <div>
            <div className="leading-none">GitHub</div>
          </div>
        </a>
        <a
          className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-700 hover:bg-gray-900 items-center rounded-lg py-2 px-4 ml-2 mb-2"
          href="mailto:hi@simonbarak.de"
        >
          <Image
            alt="Email Icon"
            loading="lazy"
            width="24"
            height="24"
            decoding="async"
            data-nimg="1"
            className="w-6 h-6 rounded-full mr-2"
            style={{ color: "transparent" }}
            src="/ico/icon-mail.svg"
          />
          <div>
            <div className="leading-none">hi@simonbarak.de</div>
          </div>
        </a>
      </div>
    </div>
  );
}
