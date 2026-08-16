export type ComponentStatus = "healthy" | "processing" | "waiting" | "error";

export interface DiagramNodeData {
  id: string;
  type: string; // e.g. "api_gateway", "service", "database", "queue", "user", "cloud"
  title: string;
  subtitle?: string;
  description?: string;
  icon?: string;
  status?: ComponentStatus;
  tags?: string[];
  position: { x: number; y: number };
}

export type ConnectionKind = "http" | "success" | "event" | "internal" | "error";

export interface DiagramEdgeData {
  id: string;
  source: string;
  target: string;
  kind: ConnectionKind;
  label?: string;
}

export interface Diagram {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  nodes: DiagramNodeData[];
  edges: DiagramEdgeData[];
}
