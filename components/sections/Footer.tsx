export default function Services() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* About */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Koupelnar.cz
            </h3>
            <p className="text-sm text-gray-400">
              Realizace obkladů a dlažeb. Ostrava a okolí.
            </p>
            <p className="text-sm text-gray-400">© 2026 Šimon Bařák.</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Kontakt</h3>

            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:+420777654224"
                className="hover:text-white transition"
              >
                Tel: +420 777 654 224
              </a>

              <a
                href="mailto:barak.simon.as@gmail.com"
                className="hover:text-white transition"
              >
                Email: barak.simon.as@gmail.com
              </a>
            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Adresa</h3>

            <p className="text-sm text-gray-400 leading-6">
              Májova 401/34
              <br />
              735 42, Těrlicko
              <br />
              Česká republika
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
