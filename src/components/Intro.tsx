import Image from "next/image";

export default function Intro() {
  return (
    <section className="py-12 lg:py-16 xl:py-32 bg-gray-900">
      <div className="mx-auto px-4 max-w-4xl">
        <div>
          <h1 className="mb-16 text-3xl md:text-6xl font-medium">
            Software Developer
          </h1>
        </div>
        <div className="mb-16">
          <div className="md:text-xl mb-4">
            <p>
              I&apos;m a software developer and designer, graduated from{" "}
              <a href="https://www.vut.cz/en" className="text-blue-300">
                Brno University of Technology
              </a>{" "}
              with a bachelor project{" "}
              <a href="https://stimme.studio" className="text-blue-300">
                Stimme.studio
              </a>
              . In the past worked as a prototype developer in{" "}
              <a
                href="https://www.linkedin.com/company/future-center-europe"
                className="text-blue-300"
              >
                Volkswagen Group Future Center Europe
              </a>
              . Currently I live in Berlin and work as a freelancer.
            </p>
          </div>
          <div className="flex items-center gap-4 mb-8">
            <Image
              src="/images/profile-picture-xs.jpeg"
              alt="Simon Barak profile picture"
              width={42}
              height={42}
              className="rounded-full"
            />
            <h1 className="text-xl font-medium">Simon Barak</h1>
          </div>
        </div>
      </div>
      <div className="">
        <div className="max-w-4xl mx-auto px-4 mb-2">
          <div className="flex flex-wrap items-baseline justify-start">
            {/* <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-500 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="https://twitter.com/S_SCHIACCI"
            >
              <Image
                className="w-6 h-6 mr-2"
                src="/ico/icon-twitter.svg"
                alt="Simon Barak Avatar"
                width={24}
                height={24}
              />
              <div className="">
                <div className="leading-none">Twitter</div>
              </div>
            </a> */}
            {/* <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-500 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="https://www.instagram.com/simm_eon"
            >
              <Image
                className="w-6 h-6 mr-2"
                src="/ico/icon-instagram.svg"
                alt="Simon Barak Avatar"
                width={24}
                height={24}
              />
              <div className="">
                <div className="leading-none">Instagram</div>
              </div>
            </a> */}
            <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-500 hover:bg-blue-800 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="https://www.linkedin.com/in/simon-barak/"
            >
              <Image
                className="w-6 h-6 rounded-full mr-2"
                src="/ico/icon-linkedin.svg"
                alt="Behance Icon"
                width={24}
                height={24}
              />
              <div className="">
                <div className="leading-none">LinkedIn</div>
              </div>
            </a>
            <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-500 hover:bg-blue-800 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="https://github.com/simonbarak"
            >
              <Image
                className="w-6 h-6 rounded-full mr-2"
                src="/ico/icon-github.svg"
                alt="github icon"
                width={24}
                height={24}
              />
              <div className="">
                <div className="leading-none">GitHub</div>
              </div>
            </a>
            <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-500 hover:bg-blue-800 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="mailto:simon@hlasem.com"
            >
              <Image
                className="w-6 h-6 rounded-full mr-2"
                src="/ico/icon-mail.svg"
                alt="Avatar of Jonathan Reinink"
                width={24}
                height={24}
              />
              <div className="">
                <div className="leading-none">simon@hlasem.com</div>
              </div>
            </a>
          </div>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap px-4"></div>
        </div>
      </div>
    </section>
  );
}
