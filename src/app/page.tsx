"use client";

import { useTheme } from "@/components/theme-provider";
import { Sparkles, Clock, BookOpen, Calendar, TrendingUp } from "@/components/icons";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-24 md:pb-8">
      <div className="flex items-start justify-between pt-1">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight">Good morning</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Ready to continue your medical journey?</p>
        </div>
        <div className="text-[11px] px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium capitalize">
          {theme.replace("-", " ")}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-medium">Cardiovascular Block</h2>
          <span className="text-xs text-muted-foreground">Week 4 of 8</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: "48%" }} />
        </div>
        <p className="text-xs text-muted-foreground mt-2.5">Overall progress · 48%</p>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">Today</h3>
        <div className="space-y-2">
          <TaskItem icon={BookOpen} title="Cardiac Embryology Lecture" meta="Revision Pass 2" />
          <TaskItem icon={Clock} title="Focus Session" meta="25 min · Heart Anatomy" />
          <TaskItem icon={Calendar} title="CBL: Heart Failure" meta="14:00 – 15:30" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <QuickAction icon={Sparkles} label="Ask AI" href="/ai" />
        <QuickAction icon={BookOpen} label="Study Plan" href="/study" />
        <QuickAction icon={TrendingUp} label="Grades" href="/more" />
        <QuickAction icon={Clock} label="Focus Lab" href="/focus" />
      </div>

      <div className="card p-4 flex items-center gap-3">
        <Sparkles className="h-4 w-4 text-primary shrink-0" />
        <span className="text-sm text-muted-foreground">What can I help you with today?</span>
      </div>
    </div>
  );
}

function TaskItem({ icon: Icon, title, meta }: { icon: any; title: string; meta: string }) {
  return (
    <div className="card flex items-center gap-3 p-3.5 hover:bg-muted/40">
      <div className="p-2 rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{meta}</p>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, href }: { icon: any; label: string; href: string }) {
  return (
    <a href={href} className="card flex flex-col items-center justify-center gap-2 p-4 hover:bg-muted/40 text-center">
      <Icon className="h-6 w-6 text-primary" />
      <span className="text-sm font-medium">{label}</span>
    </a>
  );
}
