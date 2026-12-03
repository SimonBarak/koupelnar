import Image from "next/image";

export default function Location() {
  return (
    <div className="">
      <section
        id="lokality"
        aria-labelledby="location-heading"
        className="w-full"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-8 mt-20">
            {/* Text content */}
            <div className="w-full md:w-1/2 max-w-xl mb-8">
              <p className="text-sm font-medium mb-4">Oblast působnosti</p>

              <h2
                id="location-heading"
                className="text-4xl md:text-5xl font-medium mb-8 leading-tight"
              >
                Ostrava, Havířov
                <br />a Český Těšín
              </h2>

              <div className="md:text-xl">
                <p>
                  Realizuji koupelny v Ostravě, Havířově, Českém Těšíně a
                  širokém okolí podhůří Beskyd. Důležitá je pro mě nejen
                  estetika, ale také funkčnost, kvalitní materiály a precizní
                  řemeslné zpracování. Mým cílem je vytvořit koupelnu, která
                  bude dlouhodobě sloužit a ve které se budete každý den cítit
                  dobře.
                </p>
              </div>
            </div>

            {/* Map image */}
            <div className="flex flex-1 md:w-2/3 justify-center items-center md:p-16">
              <Image
                src="/images/beskydy-b.webp"
                alt="Beskydy jsou moje oblast působnosti – Ostrava, Havířov a Český Těšín"
                width={200}
                height={300}
                className="w-full max-w-xl h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
