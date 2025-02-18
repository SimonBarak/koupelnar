import Image from "next/image";
import { Grid } from "./Backgrounds/Grid";
//import StartButton from "./StartButton";
export default function Intro() {
  return (
    <section className="container mx-auto px-4 py-12 md:py-20 w-full text-left">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mt-20">
        <div className="">
          <div className="mb-10">
            <h1 className="text-4xl md:text-8xl font-medium">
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
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <Image
            src="https://res.cloudinary.com/dhxmg9p4i/image/upload/v1739893512/loners/xilh4yzhcu3ghcxchl47.webp"
            alt="Simon Barak profile picture"
            width={200}
            height={300}
            className="w-full max-w-96 object-cover"
          />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Grid />
      </div>
    </section>
  );
}
