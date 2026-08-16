import type { Node, Edge } from "reactflow";

const BASE = "/api/diagrams";

export interface DiagramPayload {
  id?: string;
  name: string;
  nodes: Node[];
  edges: Edge[];
}

export async function listDiagrams() {
  const res = await fetch(BASE);
  return res.json();
}

export async function getDiagram(id: string) {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export async function createDiagram(payload: DiagramPayload) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function updateDiagram(id: string, payload: DiagramPayload) {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}
