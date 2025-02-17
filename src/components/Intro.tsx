import Image from "next/image";
import { Grid } from "./Backgrounds/Grid";

export default function Intro() {
  return (
    <section className="container mx-auto py-12 md:py-20 w-full text-left">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mt-20">
        <div className="">
          <div className="mb-10">
            <h1 className="text-3xl md:text-8xl font-medium">
              Web Development
              <br />
              practice in Berlin
            </h1>
          </div>
          <div className="max-w-2xl mb-8">
            <div className="md:text-xl mb-4">
              <p>
                I build web applications with clean design and precise
                impelentation.
              </p>
            </div>
          </div>

          {/* <div>
            <StartButton size={"large"} href={"/contact"} text={"Let's talk"} />
          </div> */}
        </div>
        <div className="mb-16">
          <div className="md:text-xl mb-4">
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
              . In the past, I worked as a prototype developer in{" "}
              <a
                href="https://www.linkedin.com/company/future-center-europe"
                className="text-blue-400 hover:text-blue-600"
              >
                Volkswagen Group Future Center Europe
              </a>
              . Currently I live in Berlin and work as a freelancer.
            </p>
          </div>
          <div className="flex items-center gap-4 mb-8">
            <Image
              src="https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638129/loners/profile-picture-xs.jpg"
              alt="Simon Barak profile picture"
              width={42}
              height={42}
              className="rounded-full"
            />
            <h1 className="text-xl">Simon Barak</h1>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Grid />
      </div>
    </section>
  );
}
