import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { Diagram } from "../types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "..", "data");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function listDiagrams(): Promise<Diagram[]> {
  await ensureDataDir();
  const files = await fs.readdir(DATA_DIR);
  const diagrams: Diagram[] = [];
  for (const file of files) {
    if (file.endsWith(".json")) {
      const raw = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
      diagrams.push(JSON.parse(raw));
    }
  }
  return diagrams.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getDiagram(id: string): Promise<Diagram | null> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, `${id}.json`), "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function saveDiagram(diagram: Diagram): Promise<Diagram> {
  await ensureDataDir();
  await fs.writeFile(
    path.join(DATA_DIR, `${diagram.id}.json`),
    JSON.stringify(diagram, null, 2),
    "utf-8"
  );
  return diagram;
}

export async function deleteDiagram(id: string): Promise<void> {
  await ensureDataDir();
  try {
    await fs.unlink(path.join(DATA_DIR, `${id}.json`));
  } catch {
    // no-op if not found
  }
}
