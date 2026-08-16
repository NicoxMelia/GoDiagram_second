import { componentLibrary, categoryColors } from "../data/componentLibrary";

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, type: string) => {
    event.dataTransfer.setData("application/savds-component", type);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-surface">
      <div className="border-b border-border px-4 py-4">
        <h1 className="text-sm font-bold tracking-tight text-text">SAVDS Studio</h1>
        <p className="text-xs text-slate-500">Software Architecture Diagrams</p>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Components
        </p>
        <div className="flex flex-col gap-2">
          {componentLibrary.map((c) => {
            const colors = categoryColors[c.category];
            return (
              <div
                key={c.type}
                draggable
                onDragStart={(e) => onDragStart(e, c.type)}
                className={`cursor-grab rounded-xl border ${colors.border} bg-white px-3 py-2 shadow-sm transition hover:shadow-md active:cursor-grabbing`}
              >
                <div className="flex items-center gap-2">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-sm ${colors.iconBg}`}>
                    {c.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-text">{c.title}</p>
                    <p className="truncate text-[10px] text-slate-400">{c.subtitle}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
