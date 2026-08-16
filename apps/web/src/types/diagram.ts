export type ComponentStatus = "healthy" | "processing" | "waiting" | "error";

export type ComponentCategory =
  | "user"
  | "cloud"
  | "gateway"
  | "service"
  | "database"
  | "cache"
  | "queue"
  | "external";

export interface ComponentDefinition {
  type: string;
  category: ComponentCategory;
  title: string;
  subtitle?: string;
  defaultStatus: ComponentStatus;
  emoji: string; // placeholder icon glyph; swap for Lucide/Heroicons in production
}

export type ConnectionKind = "http" | "success" | "event" | "internal" | "error";

export interface AppNodeData {
  title: string;
  subtitle?: string;
  description?: string;
  status: ComponentStatus;
  category: ComponentCategory;
  emoji: string;
  stepNumber?: number;
}
