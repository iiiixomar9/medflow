"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Heart } from "@/components/icons";

export default function FocusPage() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const modes = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  };

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - (startTimeRef.current || Date.now())) / 1000);
        const remaining = modes[mode] - elapsed;
        if (remaining <= 0) {
          setTimeLeft(0);
          setIsRunning(false);
          clearInterval(intervalRef.current!);
        } else {
          setTimeLeft(remaining);
        }
      }, 250);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, mode]);

  const toggle = () => setIsRunning(!isRunning);
  const reset = () => {
    setIsRunning(false);
    setTimeLeft(modes[mode]);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = 1 - timeLeft / modes[mode];

  return (
    <div className="max-w-md mx-auto flex flex-col items-center justify-center min-h-[60vh] space-y-8 pb-20 md:pb-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-1">Anatomy Focus Lab</h1>
        <p className="text-sm text-muted-foreground">Heart Anatomy Journey</p>
      </div>

      <div className="relative w-64 h-64">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress)}`}
            strokeLinecap="round"
            className="text-primary transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Heart className="h-8 w-8 text-primary mb-2" />
          <div className="text-5xl font-light tabular-nums">
            {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
          </div>
          <div className="text-xs text-muted-foreground mt-1 capitalize">{mode}</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
        >
          {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={reset}
          className="p-3 rounded-full border border-border hover:bg-muted transition-colors"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </div>

      <div className="flex gap-2">
        {(["focus", "short", "long"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setTimeLeft(modes[m]);
              setIsRunning(false);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              mode === m
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {m === "focus" ? "25m" : m === "short" ? "5m" : "15m"}
          </button>
        ))}
      </div>

      <p className="text-xs text-center text-muted-foreground max-w-xs">
        Progressive anatomical assembly will appear here once 3D models are loaded. Currently showing timer visualization.
      </p>
    </div>
  );
}
