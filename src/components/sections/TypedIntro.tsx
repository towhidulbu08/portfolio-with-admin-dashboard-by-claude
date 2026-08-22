"use client";

import { useEffect, useState } from "react";

export default function TypedIntro({ text }: { text: string }) {
  const lines = text.split("\n");
  const [visible, setVisible] = useState<string[]>(lines.map(() => ""));
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const current = lines[lineIndex];
    let i = 0;
    const speed = current.startsWith(">") ? 18 : 45;

    const id = setInterval(() => {
      i++;
      setVisible((prev) => {
        const next = [...prev];
        next[lineIndex] = current.slice(0, i);
        return next;
      });
      if (i >= current.length) {
        clearInterval(id);
        setTimeout(() => setLineIndex((n) => n + 1), 250);
      }
    }, speed);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIndex]);

  return (
    <div className="font-mono text-sm leading-relaxed text-muted md:text-base">
      {visible.map((line, idx) => (
        <div key={idx} className={line.startsWith(">") ? "text-paper" : "text-signal"}>
          {line}
          {idx === lineIndex && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-signal align-middle" />}
        </div>
      ))}
    </div>
  );
}
