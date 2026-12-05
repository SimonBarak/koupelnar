import ContactButtons from "../buttons/ContactButtons";

export default function Contact() {
  return (
    <section
      id="kontakt"
      className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20 w-full text-left "
    >
      <div className="flex flex-col md:flex-row items-center gap-8 mt-20">
        <div className="w-full md:w-1/2 max-w-xl mb-8">
          <div className="text-4xl font-medium mb-8">Kontakt</div>
          <div className="my-20">
            <p className="text-lg max-w-2xl">
              Plánujete projekt nebo hledáte vhodné řešení? Rád se s vámi
              nezávazně setkám a společně probereme možnosti spolupráce.
              Nejjednodušší způsob, jak mě kontaktovat, je zavolat a domluvit si
              schůzku.
            </p>
          </div>
          <div className="flex flex-wrap items-baseline">
            <ContactButtons />
          </div>
        </div>
        <div className="flex flex-1 md:w-2/3 justify-center items-center">
          <div className="flex align-middle">
            <img
              src="https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796465046/koupelnar/portrait_a.webp"
              alt="Beskydy jsou moje oblast působnosti – Ostrava, Havířov a Třinec"
              className="w-full h-full object-cover max-w-48 lg:max-w-64"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
