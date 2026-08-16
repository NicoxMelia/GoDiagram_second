import { Router } from "express";
import { nanoid } from "nanoid";
import {
  listDiagrams,
  getDiagram,
  saveDiagram,
  deleteDiagram,
} from "../storage/fileStorage.js";
import type { Diagram } from "../types.js";

export const diagramsRouter = Router();

diagramsRouter.get("/", async (_req, res) => {
  const diagrams = await listDiagrams();
  res.json(diagrams);
});

diagramsRouter.get("/:id", async (req, res) => {
  const diagram = await getDiagram(req.params.id);
  if (!diagram) return res.status(404).json({ error: "Not found" });
  res.json(diagram);
});

diagramsRouter.post("/", async (req, res) => {
  const now = new Date().toISOString();
  const diagram: Diagram = {
    id: nanoid(10),
    name: req.body.name || "Untitled Diagram",
    createdAt: now,
    updatedAt: now,
    nodes: req.body.nodes || [],
    edges: req.body.edges || [],
  };
  await saveDiagram(diagram);
  res.status(201).json(diagram);
});

diagramsRouter.put("/:id", async (req, res) => {
  const existing = await getDiagram(req.params.id);
  if (!existing) return res.status(404).json({ error: "Not found" });
  const updated: Diagram = {
    ...existing,
    name: req.body.name ?? existing.name,
    nodes: req.body.nodes ?? existing.nodes,
    edges: req.body.edges ?? existing.edges,
    updatedAt: new Date().toISOString(),
  };
  await saveDiagram(updated);
  res.json(updated);
});

diagramsRouter.delete("/:id", async (req, res) => {
  await deleteDiagram(req.params.id);
  res.status(204).send();
});
