"use client";

import { motion, useReducedMotion } from "motion/react";

export default function RevealText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return <motion.span className="reveal-text" aria-label={text} initial={reduced ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
    {text.split(" ").map((word, index) => <span className="reveal-word" aria-hidden="true" key={`${index}-${word}`}>
      <motion.span variants={{ hidden: { y: "105%", opacity: 0 }, visible: { y: 0, opacity: 1 } }} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : index * 0.035, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>{" "}
    </span>)}
  </motion.span>;
}
