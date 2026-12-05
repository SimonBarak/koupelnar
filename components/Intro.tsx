export default function Intro() {
  const services = [
    "Velkoformátové obklady",
    "Pokládka dlažby",
    "Kamenické rohy",
    "Obklady koupelen",
    "Kuchyňské zástěny",
    "Technické místnosti",
  ];

  return (
    <section
      className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 text-left"
      aria-labelledby="hero-heading"
    >
      <div className="flex flex-col justify-center py-24 sm:py-28 md:py-40 lg:py-52">
        <div className="max-w-6xl">
          {/* Location */}
          <p className="text-xs sm:text-sm leading-relaxed tracking-[0.12em] text-neutral-400 mb-5 md:mb-6">
            OSTRAVA · HAVÍŘOV · TŘINEC
          </p>

          {/* Main heading */}
          <h1
            id="hero-heading"
            className="text-2xl sm:text-2xl md:text-6xl lg:text-8xl font-medium text-yellow-50 leading-[1.05] tracking-[-0.04em]"
          >
            Obkladačské práce
            <br />
            <span>poctivě a do detailu.</span>
          </h1>

          {/* Intro text */}

          {/* Services */}
          <div className="mt-9 md:mt-14 max-w-3xl">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 md:gap-x-12 gap-y-2 md:gap-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-2 text-base sm:text-lg md:text-xl leading-snug text-yellow-50"
                >
                  <span
                    className="mt-[0.45em] w-1.5 shrink-0 rounded-full bg-yellow-50"
                    aria-hidden="true"
                  />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-10 md:mt-16 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#realizace"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-4 bg-yellow-50 text-neutral-950 text-sm sm:text-base font-medium hover:bg-yellow-100 transition-colors"
            >
              Prohlédnout realizace
              <span className="ml-3" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              href="#kontakt"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-4 border border-yellow-50/40 text-yellow-50 text-sm sm:text-base font-medium hover:bg-yellow-50 hover:text-neutral-950 transition-colors"
            >
              Nezávazně poptat realizaci
              <span className="ml-3" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
