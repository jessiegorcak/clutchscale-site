"use client";

import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Clock, Sparkles, Workflow } from "lucide-react";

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
    subtitle: "ClutchMotion · web",
    metric: "94 ms",
    detail: "Interactive 3D flagship qualifies intent on arrival, captures attribution, and triggers instant routing.",
    x: "3%",
    y: "34%",
  },
  {
    id: "voice",
    title: "ClutchVoice AI",
    subtitle: "realtime · sub-300ms",
    metric: "210 ms",
    detail: "Natural-voice AI answers or calls back in under 2 seconds, qualifies budget & timeline, and logs the transcript.",
    x: "37%",
    y: "11%",
  },
  {
    id: "crm",
    title: "ClutchCRM Sync",
    subtitle: "pipeline · follow-up",
    metric: "86 ms",
    detail: "Creates the deal in your pipeline, assigns ownership, and fires compliant SMS & email follow-up automatically.",
    x: "37%",
    y: "59%",
  },
  {
    id: "booked",
    title: "Call Booked",
    subtitle: "confirmed · live",
    metric: "100% synced",
    detail: "Prospect lands directly on your calendar with full AI brief, call recording, and deal value attached.",
    x: "71%",
    y: "34%",
  },
];

const INITIAL_RUNS = [
  { time: "09:41:02", name: "3d.lead -> voice.qualified -> deal.booked", duration: "128 ms" },
  { time: "09:38:51", name: "inbound.voice -> calendar.confirmed", duration: "214 ms" },
  { time: "09:34:19", name: "pipeline.won -> client_portal.live", duration: "96 ms" },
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
        { name: "3d.lead -> voice.qualified -> deal.booked", duration: String(108 + (sec % 45)) + " ms" },
        { name: "inbound.voice -> calendar.confirmed", duration: String(185 + (sec % 60)) + " ms" },
        { name: "missed_call -> instant_sms.rebooked", duration: String(82 + (sec % 30)) + " ms" },
      ];
      const next = templates[sec % templates.length];
      setRuns((prev) => [{ time: ts, ...next }, ...prev.slice(0, 2)]);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  return (
    <div className="relative rounded-2xl border border-white/[0.12] bg-inkCard/90 p-4 shadow-[0_28px_90px_rgba(0,0,0,0.68),0_0_60px_rgba(255,46,136,0.12)] backdrop-blur-xl sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-lilacMist">
          <Workflow className="h-3.5 w-3.5 text-heatOrangeLight" />
          <span className="font-semibold text-porcelainText">ClutchFlow Revenue Engine</span>
          <span className="hidden text-plumMuted sm:inline">· 4 live stages</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-heatMagenta/35 bg-heatMagenta/15 px-2.5 py-0.5 font-mono text-[10px] text-heatMagentaLight">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-heatOrange" />
          live
        </div>
      </div>

      {/* Mobile 2x2 node grid */}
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
                  ? "border-heatMagenta/80 bg-[#21132D]"
                  : isPulsing
                  ? "border-heatOrange/60 bg-[#1B1026]"
                  : "border-white/10 bg-[#0A060E]/90")
              }
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-display text-xs font-semibold text-porcelainText">{node.title}</span>
                <span className={"h-1.5 w-1.5 shrink-0 rounded-full " + (isSelected || isPulsing ? "bg-heatOrange" : "bg-heatVioletLight")} />
              </div>
              <div className="mt-0.5 truncate font-mono text-[9.5px] text-lilacMist">{node.subtitle}</div>
              <div className="mt-1 font-mono text-[10px] text-heatOrangeLight">{node.metric}</div>
            </button>
          );
        })}
      </div>

      {/* Desktop/Tablet interactive SVG-connected node canvas */}
      <div className="relative mt-3 hidden h-[268px] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-ink/90 sm:block">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(rgba(255,214,232,0.28) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 268" preserveAspectRatio="none">
          <defs>
            <linearGradient id="flow-warm" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FF2E88" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="flow-cool" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF2E88" stopOpacity="0.80" />
              <stop offset="100%" stopColor="#7B5CFF" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path d="M 164 128 C 198 128, 198 66, 224 66" stroke="url(#flow-warm)" strokeWidth="1.9" fill="none" />
          <path d="M 164 128 C 198 128, 198 194, 224 194" stroke="url(#flow-cool)" strokeWidth="1.9" fill="none" />
          <path d="M 380 66 C 408 66, 408 128, 428 128" stroke="url(#flow-warm)" strokeWidth="1.9" fill="none" />
          <path d="M 380 194 C 408 194, 408 128, 428 128" stroke="url(#flow-cool)" strokeWidth="1.9" fill="none" />
          <text x="184" y="90" fill="#FF7A45" fontSize="10" fontFamily="monospace">voice</text>
          <text x="186" y="176" fill="#A78BFA" fontSize="10" fontFamily="monospace">crm</text>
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
                "group absolute w-[26.5%] rounded-xl border p-2.5 text-left transition-all duration-300 " +
                (isSelected
                  ? "border-heatMagenta/80 bg-[#22132E] shadow-[0_0_26px_rgba(255,46,136,0.24)]"
                  : isPulsing
                  ? "border-heatOrange/60 bg-[#1B1026]"
                  : "border-white/10 bg-[#110A18]/95 hover:border-white/25")
              }
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-display text-xs font-semibold text-porcelainText">{node.title}</span>
                <span
                  className={
                    "h-1.5 w-1.5 shrink-0 rounded-full " +
                    (isSelected || isPulsing ? "bg-heatOrange shadow-[0_0_8px_#FF5A1F]" : "bg-heatVioletLight")
                  }
                />
              </div>
              <div className="mt-0.5 truncate font-mono text-[9.5px] text-lilacMist">{node.subtitle}</div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px]">
                <span className="text-heatOrangeLight">{node.metric}</span>
                <CheckCircle2 className="h-3 w-3 text-heatMagentaLight" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Node Inspector */}
      <div className="mt-3 rounded-xl border border-white/[0.08] bg-ink/85 p-3">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-heatOrangeLight">
            <Sparkles className="h-3.5 w-3.5" />
            {selected.title}
          </span>
          <span className="text-plumMuted">tap any stage to inspect</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-lilacMist">{selected.detail}</p>
      </div>

      {/* Live Execution Log */}
      <div className="mt-3 rounded-xl border border-white/[0.08] bg-ink/80 px-3 py-2.5 font-mono text-[10.5px]">
        <div className="mb-1.5 flex items-center justify-between text-plumMuted">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-heatMagentaLight" />
            LIVE PIPELINE STREAM
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            real-time
          </span>
        </div>
        <div className="space-y-1">
          {runs.map((r, i) => (
            <div key={r.time + i} className="flex items-center justify-between gap-2 text-lilacMist">
              <span className="truncate">
                <span className="text-plumMuted">{r.time}</span>{" "}
                <span className={i === 0 ? "text-porcelainText" : "text-lilacMist/80"}>{r.name}</span>
              </span>
              <span className={i === 0 ? "shrink-0 text-heatOrangeLight" : "shrink-0 text-plumMuted"}>{r.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
