"use client";

import { useTheme } from "@/components/theme-provider";
import { Sparkles, Clock, BookOpen, Calendar, TrendingUp } from "@/components/icons";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Good morning</h1>
          <p className="text-muted-foreground text-sm">Ready to continue your medical journey?</p>
        </div>
        <div className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
          {theme.replace("-", " ")}
        </div>
      </div>

      {/* Current Course Progress */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-medium">Cardiovascular Block</h2>
          <span className="text-sm text-muted-foreground">Week 4 of 8</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div className="bg-primary h-2 rounded-full" style={{ width: "48%" }} />
        </div>
        <p className="text-xs text-muted-foreground mt-2">Overall progress: 48%</p>
      </div>

      {/* Today's Tasks */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Today</h3>
        <div className="space-y-2">
          <TaskItem icon={BookOpen} title="Cardiac Embryology Lecture" meta="Revision Pass 2" />
          <TaskItem icon={Clock} title="Focus Session" meta="25 min · Heart Anatomy" />
          <TaskItem icon={Calendar} title="CBL: Heart Failure" meta="14:00 – 15:30" />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <QuickAction icon={Sparkles} label="Ask AI" href="/ai" />
        <QuickAction icon={BookOpen} label="Study Plan" href="/study" />
        <QuickAction icon={TrendingUp} label="Grades" href="/more" />
        <QuickAction icon={Clock} label="Focus Lab" href="/focus" />
      </div>

      {/* Universal AI Input */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Sparkles className="h-4 w-4" />
          <span>What can I help you with today?</span>
        </div>
      </div>
    </div>
  );
}

function TaskItem({ icon: Icon, title, meta }: { icon: any; title: string; meta: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors">
      <div className="p-2 rounded-md bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{title}</p>
        <p className="text-xs text-muted-foreground">{meta}</p>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, href }: { icon: any; label: string; href: string }) {
  return (
    <a
      href={href}
      className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-colors text-center"
    >
      <Icon className="h-6 w-6 text-primary" />
      <span className="text-sm font-medium">{label}</span>
    </a>
  );
}
