export default function Intro() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 text-left">
      <div className="flex flex-col justify-center py-36 md:py-52 lg:py-64 ">
        {/* Main typography */}
        <div className="max-w-6xl">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-medium text-yellow-50">
            Realizace obkadů,
            <br className="block" />
            <span>poctivě a do detailu.</span>
          </h1>

          <div className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="mt-8 md:mt-12 flex">
              <ul className="max-w-xl text-xl md:text-xl lg:text-2xl leading-[1.2] tracking-[-0.04em] font-normal text-yellow-50 list-disc pl-6">
                <li>Velkoformátové obklady</li>
                <li>Pokládka dlažby</li>
                <li>Kamenické rohy</li>
                <li>Technické místností</li>
              </ul>
            </div>

            <p className="max-w-xs text-sm md:text-base leading-relaxed text-neutral-500">
              Ostrava, Havířov, Třinec
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
