"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50">
      <div className="container">
        <div className="">
          <div className="flex justify-between items-center">
            <div className="py-4">
              <Link href={"/"}>
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="currentColor" />
                </svg>
              </Link>
            </div>
            <div className="hidden md:block lx:px-8 py-5">
              <div className="backdrop-blur-[20px] px-5 lg:px-10 py-5 supports-[backdrop-filter]:bg-[--slate-1]/90 rounded-xl">
                <nav className="flex gap-6 items-center">
                  <div className="">
                    <Link href="/projects">Projects</Link>
                  </div>
                  <div className="">
                    <Link href="/casestudies">Blog</Link>
                  </div>
                  <div className="">
                    <Link href="/#about">About</Link>
                  </div>
                  <div className="">
                    <Link href="/#contact">Contact</Link>
                  </div>
                </nav>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="md:hidden p-2"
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
            <nav className="md:hidden py-4 h-screen w-screen">
              <div className="flex flex-col gap-4">
                <div className="text-xl">
                  <Link href="/projects" onClick={() => setIsOpen(false)}>
                    Projects
                  </Link>
                </div>
                <div className="text-xl">
                  <Link href="/casestudies" onClick={() => setIsOpen(false)}>
                    Case Studies
                  </Link>
                </div>
                <div className="text-xl">
                  <Link href="/#about" onClick={() => setIsOpen(false)}>
                    About
                  </Link>
                </div>
                <div className="text-xl">
                  <Link href="/#contact" onClick={() => setIsOpen(false)}>
                    Contact
                  </Link>
                </div>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
