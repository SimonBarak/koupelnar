import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="container mx-auto px-4 py-12 md:py-20 w-full text-left"
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mt-20">
        <div className="">
          <div className="max-w-2xl mb-8">
            <div className="text-4xl font-medium mb-8">About me</div>
            <div className="md:text-xl">
              <p>
                I&apos;m a software developer and designer, graduated from{" "}
                <a
                  href="https://www.vut.cz/en"
                  className="text-blue-400 hover:text-blue-600"
                >
                  Brno University of Technology
                </a>{" "}
                with a bachelor project{" "}
                <a
                  href="https://stimme.studio"
                  className="text-blue-400 hover:text-blue-600"
                >
                  Stimme.studio
                </a>
                . In the past I have worked as a prototype developer in{" "}
                <a
                  href="https://www.linkedin.com/company/future-center-europe"
                  className="text-blue-400 hover:text-blue-600"
                >
                  Volkswagen Group Future Center Europe
                </a>
                .
                <br />
                Currently I live in Berlin and work as a freelancer.
              </p>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <Image
            src="https://res.cloudinary.com/dhxmg9p4i/image/upload/v1739893512/loners/xilh4yzhcu3ghcxchl47.webp"
            alt="Simon Barak profile picture"
            width={200}
            height={300}
            className="w-full max-w-72 object-cover"
          />
        </div>
      </div>
      {/* <div className="absolute inset-0 -z-10 overflow-hidden">
        <Grid />
      </div> */}
    </section>
  );
}
