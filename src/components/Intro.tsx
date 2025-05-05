import ContactButtons from "./Groups/ContactButtons";
import MachineWriter from "./Machines/MachineWriter";

//import StartButton from "./StartButton";
export default function Intro() {
  return (
    <section className="max-w-6xl mx-auto px-4 w-full text-left">
      <div className="py-24 md:py-28 lg:py-48 xl:py-48">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8">
          <div className="">
            <div className="mb-2 md:mb-4">
              <h1 className="text-2xl md:text-4xl font-medium">
                {" "}
                Hi, I&apos;m Simon Barak
              </h1>
            </div>
            <div className="mb-20">
              <h2 className="text-2xl md:text-4xl font-medium">
                <span>{">"}</span> <MachineWriter />
              </h2>
            </div>
            <div className="">
              <ContactButtons />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
