import { Handle, Position, type NodeProps } from "reactflow";
import type { AppNodeData } from "../../types/diagram";
import { categoryColors, statusColors } from "../../data/componentLibrary";

export default function ServiceNode({ data }: NodeProps<AppNodeData>) {
  const colors = categoryColors[data.category] ?? categoryColors.service;
  const status = statusColors[data.status] ?? statusColors.healthy;

  return (
    <div
      className={`relative min-w-[220px] rounded-card border ${colors.border} bg-surface/90 backdrop-blur-sm shadow-card px-4 py-3.5`}
    >
      <Handle type="target" position={Position.Left} className="!bg-slate-300 !w-2 !h-2" />
      <Handle type="source" position={Position.Right} className="!bg-slate-300 !w-2 !h-2" />

      <div className="flex items-start gap-3">
        {data.stepNumber !== undefined && (
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-white">
            {data.stepNumber}
          </div>
        )}
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg ${colors.iconBg}`}
        >
          {data.emoji}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text">{data.title}</p>
          {data.subtitle && (
            <p className="truncate text-xs text-slate-500">{data.subtitle}</p>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
        <span className={`text-[11px] font-medium capitalize ${status.text}`}>
          {data.status}
        </span>
      </div>
    </div>
  );
}
