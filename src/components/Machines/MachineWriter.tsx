"use client";

import { useEffect, useState } from "react";
import MachineLetter from "./MachineLetter";

export default function TextWriter() {
  // Write JS animation of text writer

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("Software Developer");

  useEffect(() => {
    const textArrays = [
      "Software Developer",
      "I am here to build great things",
      "Living in Berlin",
      "Technology Enthusiast",
      "Fullstack Developer",
    ];

    function transfromIntoNextState(state: number) {
      const nextIndex = (state + 1) % textArrays.length;
      setCurrentText(textArrays[nextIndex]);
      setCurrentIndex(nextIndex);
    }

    const interval = setInterval(() => {
      transfromIntoNextState(currentIndex);
    }, 5000);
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
