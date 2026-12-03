export default function Intro() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 text-left">
      <div className="flex flex-col justify-center py-36 md:py-52 lg:py-64 ">
        {/* Main typography */}
        <div className="max-w-6xl">
          <h1 className="text-4xl md:text-6xl lg:text-8xl leading-[0.97] tracking-[-0.045em] font-medium">
            Realizace koupelen
            <br className="block" />
            <span> bez kompromisů</span>
          </h1>

          <div className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <h2 className="max-w-2xl text-2xl md:text-3xl lg:text-4xl leading-[1.2] tracking-[-0.04em] font-normal ">
              velkoformátové obklady, poctivě a do detailů.
            </h2>

            <p className="max-w-xs text-sm md:text-base leading-relaxed text-neutral-500">
              Ostrava, Havířov, Třinec
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
