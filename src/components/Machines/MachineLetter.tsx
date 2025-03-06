// Create simple react component that will display a letter

import { useEffect, useState } from "react";
type MachineLetterProps = {
  letter: string;
  delay: number;
};

export default function MachineLetter({ letter, delay }: MachineLetterProps) {
  const animationCharacters = "giyqoz*.-_/";

  const [finnalLetter, setFinnalLetter] = useState("");

  useEffect(() => {
    let cycles = 0;
    setTimeout(() => {
      const interval = setInterval(() => {
        if (cycles >= 3) {
          clearInterval(interval);
          setFinnalLetter(letter);
          return;
        }

        setFinnalLetter(
          animationCharacters[
            Math.floor(Math.random() * animationCharacters.length)
          ]
        );
        cycles++;
      }, 20);

      return () => clearInterval(interval);
    }, delay);
  }, [letter, animationCharacters, delay]);

  return <span>{finnalLetter}</span>;
}
