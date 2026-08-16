import { connectionColors } from "../data/componentLibrary";

interface ToolbarProps {
  activeConnectionKind: string;
  onConnectionKindChange: (kind: string) => void;
  onExportPng: () => void;
  onSave: () => void;
  savingState: "idle" | "saving" | "saved";
}

const kindLabels: Record<string, string> = {
  http: "HTTP",
  success: "Success",
  event: "Event",
  internal: "Internal",
  error: "Error",
};

export default function Toolbar({
  activeConnectionKind,
  onConnectionKindChange,
  onExportPng,
  onSave,
  savingState,
}: ToolbarProps) {
  return (
    <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3">
      <div className="flex items-center gap-2">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Connector
        </span>
        {Object.entries(connectionColors).map(([kind, color]) => (
          <button
            key={kind}
            onClick={() => onConnectionKindChange(kind)}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
              activeConnectionKind === kind
                ? "border-slate-300 bg-slate-100"
                : "border-transparent hover:bg-slate-50"
            }`}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: color }} />
            {kindLabels[kind]}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onSave}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text hover:bg-slate-50"
        >
          {savingState === "saving" ? "Saving..." : savingState === "saved" ? "Saved ✓" : "Save"}
        </button>
        <button
          onClick={onExportPng}
          className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
        >
          Export PNG
        </button>
      </div>
    </div>
  );
}
