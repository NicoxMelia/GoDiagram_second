import { useCallback, useRef, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
  ReactFlowProvider,
  type Connection,
  type Edge,
  type Node,
} from "reactflow";
import "reactflow/dist/style.css";

import Sidebar from "./Sidebar";
import Toolbar from "./Toolbar";
import ServiceNode from "./nodes/ServiceNode";
import ColoredEdge from "./edges/ColoredEdge";
import { componentLibrary, connectionColors } from "../data/componentLibrary";
import { exportDiagramAsPng } from "../lib/exportImage";
import { createDiagram, updateDiagram } from "../lib/api";

const nodeTypes = { service: ServiceNode };
const edgeTypes = { colored: ColoredEdge };

let idCounter = 1;
const nextId = () => `node_${idCounter++}`;

function CanvasInner() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rf = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
  const [activeConnectionKind, setActiveConnectionKind] = useState("http");
  const [diagramId, setDiagramId] = useState<string | null>(null);
  const [savingState, setSavingState] = useState<"idle" | "saving" | "saved">("idle");

  const onConnect = useCallback(
    (connection: Connection) => {
      const newEdge: Edge = {
        ...connection,
        id: `edge_${connection.source}-${connection.target}-${Date.now()}`,
        type: "colored",
        data: { kind: activeConnectionKind },
        markerEnd: { type: "arrowclosed" as any, color: connectionColors[activeConnectionKind] },
      };
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [activeConnectionKind, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/savds-component");
      const def = componentLibrary.find((c) => c.type === type);
      if (!def || !wrapperRef.current) return;

      const bounds = wrapperRef.current.getBoundingClientRect();
      const position = rf.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode: Node = {
        id: nextId(),
        type: "service",
        position,
        data: {
          title: def.title,
          subtitle: def.subtitle,
          status: def.defaultStatus,
          category: def.category,
          emoji: def.emoji,
        },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [rf, setNodes]
  );

  const handleExportPng = useCallback(() => {
    if (!wrapperRef.current) return;
    exportDiagramAsPng(wrapperRef.current, rf, "savds-diagram.png");
  }, [rf]);

  const handleSave = useCallback(async () => {
    setSavingState("saving");
    const payload = { name: "Untitled Diagram", nodes, edges };
    if (diagramId) {
      await updateDiagram(diagramId, payload);
    } else {
      const created = await createDiagram(payload);
      setDiagramId(created.id);
    }
    setSavingState("saved");
    setTimeout(() => setSavingState("idle"), 1500);
  }, [diagramId, nodes, edges]);

  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Toolbar
          activeConnectionKind={activeConnectionKind}
          onConnectionKindChange={setActiveConnectionKind}
          onExportPng={handleExportPng}
          onSave={handleSave}
          savingState={savingState}
        />
        <div className="flex-1" ref={wrapperRef} onDragOver={onDragOver} onDrop={onDrop}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#E5E7EB" gap={20} />
            <Controls />
            <MiniMap
              nodeColor="#2563EB"
              maskColor="rgba(248,250,252,0.6)"
              className="!bg-white !border !border-border"
            />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

export default function Canvas() {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  );
}
