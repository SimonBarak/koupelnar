import Image from "next/image";

export default function About() {
  return (
    <div
      className="bg-yellow-200 text-black"
      style={{ backgroundColor: "#83CED0" }}
    >
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20 w-full text-left "
      >
        <div className="flex flex-col md:flex-row items-center gap-8 mt-20">
          <div className="w-full md:w-1/2 max-w-xl mb-8">
            <h2
              id="location-heading"
              className="text-4xl md:text-5xl font-medium mb-8 leading-tight"
            >
              Na každém
              <br />
              detailu záleží
            </h2>

            <div className="md:text-xl">
              <p>
                Důležitá je pro mě nejen estetika, ale také funkčnost, kvalitní
                materiály a precizní řemeslné zpracování. Mým cílem je vytvořit
                koupelnu, která bude dlouhodobě sloužit a ve které se budete
                každý den cítit dobře.
              </p>
            </div>
          </div>

          <div className="flex flex-1 md:w-2/3 justify-center items-center md:p-16">
            <Image
              src="/images/detail.webp"
              alt="Potrét obkladače"
              width={200}
              height={300}
              className="w-full max-w-xl h-auto object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
