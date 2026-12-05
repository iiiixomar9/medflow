"use client";

import { useTheme } from "@/components/theme-provider";
import { Settings, User, Palette, Download, Shield } from "@/components/icons";
import { exampleAttendance } from "@/lib/attendance";
import { calculateGrades, type Assessment } from "@/lib/grades";

const themes = [
  { id: "medical-mint", name: "Medical Mint", color: "#10b981" },
  { id: "midnight", name: "Midnight", color: "#1e293b" },
  { id: "ocean-blue", name: "Ocean Blue", color: "#0ea5e9" },
  { id: "lavender", name: "Lavender", color: "#a855f7" },
  { id: "sandstone", name: "Sandstone", color: "#d97706" },
  { id: "rose-quartz", name: "Rose Quartz", color: "#e11d48" },
  { id: "forest", name: "Forest", color: "#059669" },
  { id: "pure-minimal", name: "Pure Minimal", color: "#64748b" },
] as const;

const sampleAssessments: Assessment[] = [
  { id: "1", title: "Midterm Theory", category: "Theory", obtained: 42, maximum: 50, weight: 20 },
  { id: "2", title: "OSCE", category: "Practical", obtained: 38, maximum: 40, weight: 25 },
  { id: "3", title: "Final Exam", category: "Theory", obtained: null, maximum: 100, weight: 40 },
];

export default function MorePage() {
  const { theme, setTheme, appearance, setAppearance, density, setDensity } = useTheme();
  const attendance = exampleAttendance();
  const grades = calculateGrades(sampleAssessments, 75);

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-6">
      <h1 className="text-2xl font-semibold">More</h1>

      <section className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-3 mb-4">
          <User className="h-5 w-5 text-primary" />
          <h2 className="font-medium">Profile</h2>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Name</span><span>Medical Student</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">University</span><span>Not set</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Academic Year</span><span>Year 2</span></div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-medium mb-3">Attendance (Contact Hours)</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div><span className="text-muted-foreground">Total hours</span><div className="font-medium">{attendance.totalCountedHours}</div></div>
          <div><span className="text-muted-foreground">Absence allowance left</span><div className="font-medium">{attendance.remainingAbsenceAllowance}h</div></div>
          <div><span className="text-muted-foreground">Current attendance</span><div className="font-medium">{attendance.currentConfirmedAttendance}%</div></div>
          <div><span className="text-muted-foreground">Best possible</span><div className={`font-medium ${attendance.isAtRisk ? "text-destructive" : "text-primary"}`}>{attendance.bestPossibleFinalAttendance}%</div></div>
        </div>
        <p className="text-xs text-muted-foreground mt-3">{attendance.exclusionRisk}. Based on 75% minimum requirement. Example data: 120h course, 12h missed.</p>
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-medium mb-3">Grade Performance</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Current</span><span className="font-medium">{grades.currentPercentage}%</span></div>
          <div className="flex justify-between"><span>Earned / Possible</span><span>{grades.earnedMarks} / {grades.totalPossible}</span></div>
          {grades.projectedFinal && (
            <div className="flex justify-between"><span>Projected final</span><span className="font-medium">{grades.projectedFinal}%</span></div>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-3">Sample weighted assessments. Full calculation supports custom schemes and forecasting.</p>
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-3 mb-4">
          <Palette className="h-5 w-5 text-primary" />
          <h2 className="font-medium">Appearance</h2>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Theme</p>
            <div className="grid grid-cols-4 gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all ${
                    theme === t.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                  }`}
                >
                  <div className="w-6 h-6 rounded-full" style={{ backgroundColor: t.color }} />
                  <span className="text-[10px] text-center leading-tight">{t.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Appearance</p>
            <div className="flex gap-2">
              {(["light", "dark", "system"] as const).map((a) => (
                <button
                  key={a}
                  onClick={() => setAppearance(a)}
                  className={`flex-1 py-2 text-xs rounded-lg border capitalize transition-colors ${
                    appearance === a ? "bg-primary text-primary-foreground border-primary" : "border-border"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Density</p>
            <div className="flex gap-2">
              {(["compact", "comfortable"] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDensity(d)}
                  className={`flex-1 py-2 text-xs rounded-lg border capitalize transition-colors ${
                    density === d ? "bg-primary text-primary-foreground border-primary" : "border-border"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <ToolCard icon={Settings} title="Settings" description="Preferences & account" />
        <ToolCard icon={Download} title="Backup" description="Export your data" />
        <ToolCard icon={Shield} title="Privacy" description="Data & security" />
        <ToolCard icon={User} title="Grades" description="Performance tracking" />
      </div>

      <p className="text-xs text-center text-muted-foreground">
        Full Supabase authentication, data sync, and owner administration require environment configuration.
      </p>
    </div>
  );
}

function ToolCard({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <button className="flex flex-col items-start gap-1 p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-colors text-left">
      <Icon className="h-5 w-5 text-primary mb-1" />
      <span className="text-sm font-medium">{title}</span>
      <span className="text-xs text-muted-foreground">{description}</span>
    </button>
  );
}
