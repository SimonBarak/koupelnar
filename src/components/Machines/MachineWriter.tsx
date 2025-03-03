"use client";

import { useEffect, useState } from "react";
import MachineLetter from "./MachineLetter";

export default function TextWriter() {
  // Write JS animation of text writer

  const textArrays = [
    "Svelete Advocate",
    "Living in Berlin",
    "Technology Enthusiast",
    "Fullstack Developer",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("Software Engineer");

  function transfromIntoNextState(state: number) {
    const nextIndex = (state + 1) % textArrays.length;
    setCurrentText(textArrays[nextIndex]);
    setCurrentIndex(nextIndex);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      transfromIntoNextState(currentIndex);
    }, 7000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <span>
      {currentText.split("").map((letter, index) => (
        <MachineLetter key={index} letter={letter} delay={index * 100} />
      ))}
    </span>
  );
}
