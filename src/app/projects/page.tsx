"use client";

import MockupItemLg from "@/components/MockupItemLg";
import { allProjects } from "../../data/projects";
// import { useEffect } from "react";

export default function Page() {
  // useEffect(() => {
  //   const scrollToBottom = () => {
  //     const scrollHeight = document.documentElement.scrollHeight;
  //     const duration = 20000; // 30 seconds
  //     const start = window.pageYOffset;
  //     const startTime = performance.now();

  //     const scroll = (currentTime: number) => {
  //       const elapsed = currentTime - startTime;
  //       const progress = Math.min(elapsed / duration, 1);

  //       // Easing function for smooth scroll
  //       const easeInOutQuad = (t: number) => {
  //         return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  //       };

  //       window.scrollTo(
  //         0,
  //         start + (scrollHeight - start) * easeInOutQuad(progress)
  //       );

  //       if (progress < 1) {
  //         requestAnimationFrame(scroll);
  //       }
  //     };

  //     requestAnimationFrame(scroll);
  //   };

  //   // Start scrolling after a short delay
  //   const timeoutId = setTimeout(scrollToBottom, 1000);

  //   return () => clearTimeout(timeoutId);
  // }, []);

  return (
    <div className="py-20 px-4 container mx-auto">
      <h1 className="text-2xl font-medium py-12 md:py-26 lg:py-32 text-center">
        Projects
      </h1>
      <div className="">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-6 xl:gap-8">
          {allProjects.map((post) => (
            <a
              href={`/projects/${post.slug}`}
              key={post.id}
              className="flex flex-col relative"
            >
              <div className="flex justify-center items-center aspect-square ">
                <MockupItemLg size="sm" {...post} />
              </div>
              <div className="py-2 px-4 relative md:absolute bottom-0 left-0 right-0 z-10">
                <div className="flex justify-between">
                  <h2 className="font-medium">{post.title}</h2>
                  <span className="text-gray-500">{post.year}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
