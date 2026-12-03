"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 mx-auto">
      <div className={`${isOpen ? "cbg-1" : ""}`}>
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <div className="py-4 px-2">
              <Link href="/" className="flex items-center gap-3">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="36" height="36" fill="white" />
                  <path
                    d="M15.4159 7.06104H3.75195V29H15.4159V23.5606L21.4402 29H33.0401L21.4402 18.1816L33.0401 7.06104H21.4402L15.4159 12.44V7.06104Z"
                    fill="black"
                  />
                  <path
                    d="M20 17.9704L15.0296 13L10 17.9704L15.0296 23L20 17.9704Z"
                    fill="white"
                  />
                </svg>

                <span className="text-[15px] font-semibold tracking-[0.16em] leading-none text-white">
                  KOUPELNÁŘ
                </span>
              </Link>
            </div>
            <div className="hidden md:block lx:px-8 py-5">
              <div className="backdrop-blur-[20px] px-5 lg:px-10 py-5 supports-[backdrop-filter]:bg-[--slate-1]/90 rounded-xl">
                <nav className="flex gap-6 items-center">
                  <div className="">
                    <Link href="#navrhy">Návrhy</Link>
                  </div>
                  <div className="">
                    <Link href="#realizace">Realizace</Link>
                  </div>
                  <div className="">
                    <Link href="#kontakt">Kontakt</Link>
                  </div>
                </nav>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden py-2"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <nav className="md:hidden h-screen w-screen backdrop-blur-[20px] supports-[backdrop-filter]:bg-[--slate-1]/90">
          <div className="flex flex-col gap-4 p-5">
            <div className="text-2xl font-medium">
              <Link href="/projects" onClick={() => setIsOpen(false)}>
                Návrhy
              </Link>
            </div>
            <div className="text-2xl font-medium">
              <Link href="/casestudies" onClick={() => setIsOpen(false)}>
                Projekty
              </Link>
            </div>
            <div className="text-2xl font-medium">
              <Link href="/#about" onClick={() => setIsOpen(false)}>
                About
              </Link>
            </div>
            <div className="text-2xl font-medium">
              <Link href="/#kontakt" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
