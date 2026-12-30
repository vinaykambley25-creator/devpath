import { ArrowRight, ArrowDown } from "lucide-react";

interface DiagramNode {
  label: string;
  sublabel: string;
  tone?: string;
}

const TONE_MAP: Record<string, string> = {
  blue: "border-blue-500/40 bg-blue-500/10 text-blue-200",
  cyan: "border-cyan-500/40 bg-cyan-500/10 text-cyan-200",
  purple: "border-purple-500/40 bg-purple-500/10 text-purple-200",
  emerald: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
  slate: "border-slate-600/60 bg-slate-800/60 text-slate-200",
};

export function DiagramView({
  title,
  caption,
  nodes,
  type = "flow",
}: {
  title?: string;
  caption?: string;
  nodes: DiagramNode[];
  type?: string;
}) {
  if (!nodes || nodes.length === 0) return null;

  const isVertical = type === "layers" || type === "tree";

  return (
    <div className="glass-card rounded-2xl p-5">
      {title && <h4 className="mb-4 text-sm font-bold text-white">{title}</h4>}

      <div
        className={`flex ${
          isVertical
            ? "flex-col items-stretch max-w-md mx-auto gap-2.5"
            : "flex-col md:flex-row items-stretch md:items-center justify-center gap-2 overflow-x-auto pb-1"
        }`}
      >
        {nodes.map((node, i) => (
          <div
            key={`${node.label}-${i}`}
            className={`flex ${isVertical ? "flex-col" : "flex-col md:flex-row md:flex-1"} items-center gap-2 min-w-0`}
          >
            <div
              className={`rounded-xl border px-3 py-3 text-center shadow-xs w-full min-w-[110px] ${
                TONE_MAP[node.tone || "blue"] || TONE_MAP.blue
              }`}
            >
              <div className="text-xs font-bold tracking-wide leading-tight">{node.label}</div>
              <div className="mt-1 text-[10.5px] leading-snug opacity-85">{node.sublabel}</div>
            </div>
            {i < nodes.length - 1 &&
              (isVertical ? (
                <ArrowDown className="h-4 w-4 text-slate-400 shrink-0" />
              ) : (
                <>
                  <ArrowRight className="hidden md:block h-4 w-4 text-blue-500 shrink-0 diagram-flow-arrow" />
                  <ArrowDown className="md:hidden h-4 w-4 text-blue-500 shrink-0" />
                </>
              ))}
          </div>
        ))}
      </div>

      {caption && <p className="mt-4 text-center text-xs text-slate-400">{caption}</p>}
    </div>
  );
}
