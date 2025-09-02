"use client";

import React, { useEffect, useState } from "react";

interface TextAnimationProps {
  lines: string[];
  mainWords: string[];
}

const TextAnimation = ({ lines, mainWords }: TextAnimationProps) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => {
        setCurrentLineIndex((prevIndex) => (prevIndex + 1) % lines.length);
        setAnimate(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [lines.length]);

  return (
    <h1
      className={`text-4xl md:text-6xl font-bold leading-tight transform transition-all duration-500 ease-in-out ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
      }`}
    >
      {lines[currentLineIndex].split(" ").map((word, i) => {
        const isMainWord = word
          .toLowerCase()
          .includes(mainWords[currentLineIndex].toLowerCase());
        return (
          <span
            key={i}
            className={
              isMainWord
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text"
                : "text-gray-800"
            }
          >
            {i > 0 && " "}
            {word.replace(".", "")}
            {word.endsWith(".") && (
              <span className="text-blue-600">.</span>
            )}
          </span>
        );
      })}
    </h1>
  );
};

export default TextAnimation;
