"use client";
import React, { useEffect, useState } from "react";

interface TypingProps {
  texts: string[];
  speed?: number;
  pause?: number;
  className?: string;
}

const Typing: React.FC<TypingProps> = ({ texts, speed = 80, pause = 1200, className }) => {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentText = texts[textIdx];
    if (!isDeleting && charIdx <= currentText.length) {
      timer = setTimeout(() => {
        setDisplayed(currentText.slice(0, charIdx));
        setCharIdx(charIdx + 1);
      }, speed);
    } else if (isDeleting && charIdx >= 0) {
      timer = setTimeout(() => {
        setDisplayed(currentText.slice(0, charIdx));
        setCharIdx(charIdx - 1);
      }, speed / 2);
    } else if (!isDeleting && charIdx > currentText.length) {
      timer = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && charIdx < 0) {
      setIsDeleting(false);
      setTextIdx((textIdx + 1) % texts.length);
      setCharIdx(0);
    }
    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, textIdx, texts, speed, pause]);

  return <span className={className}>{displayed}|</span>;
};

export default Typing;
