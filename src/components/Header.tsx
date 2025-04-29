import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-[20px] supports-[backdrop-filter]:bg-[--slate-1]/90">
      <div className="container">
        <div className="py-4">
          <div className="flex items-center">
            <div className="grow font-bold text-[--slate-12]">
              <Link href={"/"}>
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="currentColor" />
                </svg>
              </Link>
            </div>
            <div></div>
            <nav className="hidden sm:flex gap-6 items-center">
              <div className="text-[--slate-11] hover:text-[--slate-12]">
                <Link href="/casestudies">Case Studies</Link>
              </div>
              <div className="text-[--slate-11] hover:text-[--slate-12]">
                <Link href="/projects">Projects</Link>
              </div>
              <div className="text-[--slate-11] hover:text-[--slate-12]">
                <Link href="/#about">About</Link>
              </div>
              <div className="text-[--slate-11] hover:text-[--slate-12]">
                <Link href="/#contact">Contact</Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
