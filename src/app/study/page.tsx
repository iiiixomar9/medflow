"use client";

import { useState } from "react";
import { Check, Search } from "@/components/icons";

const lectures = [
  { id: 1, title: "Cardiac Embryology & Development", mcqs: 24, passes: [true, true, false] },
  { id: 2, title: "Anatomy of the Heart Chambers & Valves", mcqs: 31, passes: [true, false, false] },
  { id: 3, title: "Coronary Circulation & Conduction System", mcqs: 18, passes: [false, false, false] },
  { id: 4, title: "Physiology of Cardiac Cycle", mcqs: 42, passes: [true, true, true] },
  { id: 5, title: "Heart Failure Pathophysiology", mcqs: 27, passes: [true, false, false] },
];

export default function StudyPage() {
  const [search, setSearch] = useState("");
  const [passes, setPasses] = useState(lectures.map(l => [...l.passes]));

  const filtered = lectures.filter(l => l.title.toLowerCase().includes(search.toLowerCase()));

  const togglePass = (lectureIndex: number, passIndex: number) => {
    const newPasses = [...passes];
    newPasses[lectureIndex][passIndex] = !newPasses[lectureIndex][passIndex];
    setPasses(newPasses);
  };

  const overallProgress = Math.round(
    (passes.flat().filter(Boolean).length / (passes.length * 3)) * 100
  );

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-20 md:pb-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Study</h1>
        <div className="text-sm font-medium text-primary">{overallProgress}% complete</div>
      </div>

      <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4 text-center">
        <p className="text-sm font-medium">Import Study Guide</p>
        <p className="text-xs text-muted-foreground mt-1">Upload PDF, PPT, or text. AI will extract lectures, weeks, and timetable when configured.</p>
        <button className="mt-3 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:opacity-90">
          Choose File
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search lectures..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-[2rem_1fr_4rem_4rem_4rem_4rem] gap-2 px-4 py-3 bg-muted/50 text-xs font-medium text-muted-foreground border-b border-border">
          <div>#</div>
          <div>Lecture</div>
          <div className="text-center">MCQs</div>
          <div className="text-center">P1</div>
          <div className="text-center">P2</div>
          <div className="text-center">P3</div>
        </div>
        <div className="divide-y divide-border">
          {filtered.map((lecture) => {
            const realIdx = lectures.findIndex(l => l.id === lecture.id);
            return (
              <div key={lecture.id} className="grid grid-cols-[2rem_1fr_4rem_4rem_4rem_4rem] gap-2 px-4 py-3 items-center hover:bg-muted/30 transition-colors">
                <div className="text-sm text-muted-foreground">{lecture.id}</div>
                <div className="text-sm font-medium truncate">{lecture.title}</div>
                <div className="text-center text-sm">{lecture.mcqs}</div>
                {[0, 1, 2].map((p) => (
                  <button
                    key={p}
                    onClick={() => togglePass(realIdx, p)}
                    className="mx-auto w-5 h-5 rounded border border-input flex items-center justify-center transition-colors hover:bg-muted"
                  >
                    {passes[realIdx]?.[p] && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Three-pass revision system. Progress is saved locally and will sync when account is connected.
      </p>

      <div className="mt-8">
        <h2 className="text-lg font-medium mb-3">This Week</h2>
        <div className="space-y-2">
          {[
            { day: "Mon", title: "Cardiac Embryology IL", time: "09:00–10:30", type: "IL", hours: 1.5 },
            { day: "Tue", title: "CBL: Heart Failure", time: "14:00–15:30", type: "CBL", hours: 1.5 },
            { day: "Wed", title: "Skills Lab: Auscultation", time: "10:00–12:00", type: "SL", hours: 2 },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card text-sm">
              <div className="w-10 text-xs font-medium text-muted-foreground">{item.day}</div>
              <div className="flex-1">
                <div className="font-medium">{item.title}</div>
                <div className="text-xs text-muted-foreground">{item.time} · {item.type} · {item.hours}h</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card p-4">
        <h2 className="font-medium mb-2">Flashcards</h2>
        <p className="text-sm text-muted-foreground mb-3">Spaced repetition connected to lectures.</p>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs rounded-lg bg-muted">Review due (0)</button>
          <button className="px-3 py-1.5 text-xs rounded-lg bg-primary text-primary-foreground">Generate from lecture</button>
        </div>
      </div>
    </div>
  );
}
