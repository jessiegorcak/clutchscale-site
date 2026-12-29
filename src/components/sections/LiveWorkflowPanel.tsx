"use client";

import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Clock, Cpu, PhoneCall, Sparkles, Workflow } from "lucide-react";

interface FlowNode {
  id: string;
  title: string;
  subtitle: string;
  metric: string;
  detail: string;
  x: string;
  y: string;
}

const NODES: FlowNode[] = [
  {
    id: "capture",
    title: "3D Site Lead",
    subtitle: "webhook · web",
    metric: "94 ms",
    detail: "Interactive WebGL landing page qualifies intent, captures UTM attribution, and fires instant webhook.",
    x: "3%",
    y: "34%",
  },
  {
    id: "voice",
    title: "AI Voice Agent",
    subtitle: "twilio · sub-300ms",
    metric: "210 ms",
    detail: "Natural-voice AI agent calls or answers in under 2 seconds, qualifies budget & timeline, and logs transcript.",
    x: "37%",
    y: "11%",
  },
  {
    id: "crm",
    title: "HighLevel CRM",
    subtitle: "ghl · pipeline",
    metric: "86 ms",
    detail: "Creates opportunity in HighLevel, assigns pipeline stage, and triggers compliant SMS/email follow-up.",
    x: "37%",
    y: "59%",
  },
  {
    id: "booked",
    title: "Call Booked",
    subtitle: "confirmed · live",
    metric: "100% synced",
    detail: "Prospect lands directly on your calendar with full AI summary, call recording, and deal value attached.",
    x: "71%",
    y: "34%",
  },
];

const INITIAL_RUNS = [
  { time: "09:41:02", name: "3d.lead -> voice.qualified -> ghl.booked", duration: "128 ms" },
  { time: "09:38:51", name: "inbound.voice -> calendar.confirmed", duration: "214 ms" },
  { time: "09:34:19", name: "ghl.pipeline -> client_portal.provisioned", duration: "96 ms" },
];

export function LiveWorkflowPanel() {
  const [selectedId, setSelectedId] = useState<string>("voice");
  const [activePulse, setActivePulse] = useState<number>(0);
  const [runs, setRuns] = useState(INITIAL_RUNS);

  useEffect(() => {
    const id = setInterval(() => {
      setActivePulse((p) => (p + 1) % NODES.length);
      const now = new Date();
      const ts = now.toTimeString().slice(0, 8);
      const sec = now.getSeconds();
      const templates = [
        { name: "3d.lead -> voice.qualified -> ghl.booked", duration: String(108 + (sec % 45)) + " ms" },
        { name: "inbound.voice -> calendar.confirmed", duration: String(185 + (sec % 60)) + " ms" },
        { name: "ghl.missed_call -> sms.rebooked", duration: String(82 + (sec % 30)) + " ms" },
      ];
      const next = templates[sec % templates.length];
      setRuns((prev) => [{ time: ts, ...next }, ...prev.slice(0, 2)]);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  return (
    <div className="relative rounded-2xl border border-[#1E2C32] bg-[#0B1012]/88 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-mist">
          <Workflow className="h-3.5 w-3.5 text-limeSignal" />
          <span className="text-chalk">Revenue Handoff Engine</span>
          <span className="hidden text-steel sm:inline">· 4 nodes / 2 branches</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-limeSignal/30 bg-limeSignal/10 px-2.5 py-0.5 font-mono text-[10px] text-limeSignal">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-limeSignal" />
          running
        </div>
      </div>

      {/* Mobile 2x2 node grid (zero clipping on 390px screens) */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
        {NODES.map((node, idx) => {
          const isSelected = node.id === selectedId;
          const isPulsing = idx === activePulse;
          return (
            <button
              key={node.id + "-m"}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={
                "rounded-xl border p-2.5 text-left transition-all " +
                (isSelected
                  ? "border-limeSignal/80 bg-[#111A1D]"
                  : isPulsing
                  ? "border-tealKinetic/60 bg-[#0D1518]"
                  : "border-white/10 bg-[#050708]/95")
              }
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-display text-xs font-semibold text-chalk">{node.title}</span>
                <span className={"h-1.5 w-1.5 shrink-0 rounded-full " + (isSelected || isPulsing ? "bg-limeSignal" : "bg-tealKinetic")} />
              </div>
              <div className="mt-0.5 truncate font-mono text-[9.5px] text-mist">{node.subtitle}</div>
              <div className="mt-1 font-mono text-[10px] text-limeSignal">{node.metric}</div>
            </button>
          );
        })}
      </div>

      {/* Desktop/Tablet interactive SVG-connected node canvas */}
      <div className="relative mt-3 hidden h-[268px] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#050708]/85 sm:block">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 268" preserveAspectRatio="none">
          <path d="M 164 128 C 198 128, 198 66, 224 66" stroke="rgba(200,255,46,0.58)" strokeWidth="1.8" fill="none" />
          <path d="M 164 128 C 198 128, 198 194, 224 194" stroke="rgba(20,241,201,0.52)" strokeWidth="1.8" fill="none" />
          <path d="M 380 66 C 408 66, 408 128, 428 128" stroke="rgba(200,255,46,0.58)" strokeWidth="1.8" fill="none" />
          <path d="M 380 194 C 408 194, 408 128, 428 128" stroke="rgba(20,241,201,0.52)" strokeWidth="1.8" fill="none" />
          <text x="186" y="92" fill="#C8FF2E" fontSize="10" fontFamily="monospace">voice</text>
          <text x="188" y="176" fill="#14F1C9" fontSize="10" fontFamily="monospace">crm</text>
        </svg>

        {NODES.map((node, idx) => {
          const isSelected = node.id === selectedId;
          const isPulsing = idx === activePulse;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              style={{ left: node.x, top: node.y }}
              className={
                "absolute w-[26.5%] min-w-[96px] rounded-xl border p-2 text-left transition-all duration-200 sm:p-2.5 " +
                (isSelected
                  ? "border-limeSignal/80 bg-[#111A1D] shadow-[0_0_24px_rgba(200,255,46,0.16)]"
                  : isPulsing
                  ? "border-tealKinetic/60 bg-[#0D1518]"
                  : "border-white/10 bg-[#0B1012]/95 hover:border-white/25")
              }
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-display text-[10.5px] font-semibold text-chalk sm:text-xs">
                  {node.title}
                </span>
                <span
                  className={
                    "h-1.5 w-1.5 shrink-0 rounded-full " +
                    (isSelected || isPulsing ? "bg-limeSignal shadow-[0_0_8px_#C8FF2E]" : "bg-tealKinetic")
                  }
                />
              </div>
              <div className="mt-0.5 truncate font-mono text-[9px] text-mist">{node.subtitle}</div>
              <div className="mt-1 font-mono text-[9.5px] text-limeSignal">{node.metric}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-xs">
        {selected.id === "voice" ? (
          <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-limeSignal" />
        ) : selected.id === "capture" ? (
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-limeSignal" />
        ) : selected.id === "crm" ? (
          <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-tealKinetic" />
        ) : (
          <Activity className="mt-0.5 h-4 w-4 shrink-0 text-limeSignal" />
        )}
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-limeSignal">
            {selected.title}
          </span>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-mist">{selected.detail}</p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-steel">
          <span>last runs</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> live telemetry
          </span>
        </div>
        {runs.map((run, idx) => (
          <div
            key={run.time + "-" + idx}
            className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5"
          >
            <div className="flex min-w-0 items-center gap-2">
              <CheckCircle2 className="h-3 w-3 shrink-0 text-limeSignal" />
              <span className="shrink-0 text-steel">{run.time}</span>
              <span className="truncate text-chalk">{run.name}</span>
            </div>
            <span className="shrink-0 text-limeSignal">{run.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
