import type { ComponentDefinition } from "../types/diagram";

// This is the seed component library. Add more entries here to grow the
// palette — this is the same list the spec calls out (Users, Gateways,
// Services, Databases, Queues, etc). Each maps to a category which drives
// the visual treatment of the node (color, icon frame, badge).
export const componentLibrary: ComponentDefinition[] = [
  { type: "user", category: "user", title: "User / Passenger", subtitle: "Mobile App / Web", defaultStatus: "healthy", emoji: "📱" },
  { type: "cloud", category: "cloud", title: "Internet / Cloud", subtitle: "Global Network", defaultStatus: "healthy", emoji: "☁️" },
  { type: "api_gateway", category: "gateway", title: "API Gateway", subtitle: "Routing & Rate Limiting", defaultStatus: "healthy", emoji: "🛡️" },
  { type: "auth_service", category: "service", title: "Authentication Service", subtitle: "Verify Identity & Tokens", defaultStatus: "healthy", emoji: "🔒" },
  { type: "microservice", category: "service", title: "Microservice", subtitle: "Business Logic", defaultStatus: "healthy", emoji: "⚙️" },
  { type: "worker", category: "service", title: "Worker / CronJob", subtitle: "Background Processing", defaultStatus: "healthy", emoji: "🔁" },
  { type: "postgresql", category: "database", title: "PostgreSQL", subtitle: "Primary Data Store", defaultStatus: "healthy", emoji: "🗄️" },
  { type: "mongodb", category: "database", title: "MongoDB", subtitle: "Document Store", defaultStatus: "healthy", emoji: "🍃" },
  { type: "redis", category: "cache", title: "Redis Cache", subtitle: "In-Memory Store", defaultStatus: "healthy", emoji: "⚡" },
  { type: "rabbitmq", category: "queue", title: "RabbitMQ", subtitle: "Message Queue", defaultStatus: "waiting", emoji: "📨" },
  { type: "kafka", category: "queue", title: "Kafka", subtitle: "Event Stream", defaultStatus: "waiting", emoji: "📡" },
  { type: "external_api", category: "external", title: "External API", subtitle: "Third-party Service", defaultStatus: "processing", emoji: "🔗" },
  { type: "notification", category: "service", title: "Notification Service", subtitle: "Email / Push / SMS", defaultStatus: "healthy", emoji: "🔔" },
];

export const categoryColors: Record<string, { border: string; badgeBg: string; badgeText: string; iconBg: string }> = {
  user: { border: "border-slate-300", badgeBg: "bg-slate-100", badgeText: "text-slate-600", iconBg: "bg-slate-100" },
  cloud: { border: "border-blue-200", badgeBg: "bg-blue-50", badgeText: "text-primary", iconBg: "bg-blue-50" },
  gateway: { border: "border-blue-200", badgeBg: "bg-blue-50", badgeText: "text-primary", iconBg: "bg-blue-50" },
  service: { border: "border-indigo-200", badgeBg: "bg-indigo-50", badgeText: "text-indigo-600", iconBg: "bg-indigo-50" },
  database: { border: "border-emerald-200", badgeBg: "bg-emerald-50", badgeText: "text-emerald-700", iconBg: "bg-emerald-50" },
  cache: { border: "border-rose-200", badgeBg: "bg-rose-50", badgeText: "text-rose-600", iconBg: "bg-rose-50" },
  queue: { border: "border-orange-200", badgeBg: "bg-orange-50", badgeText: "text-orange-600", iconBg: "bg-orange-50" },
  external: { border: "border-purple-200", badgeBg: "bg-purple-50", badgeText: "text-purple-600", iconBg: "bg-purple-50" },
};

export const statusColors: Record<string, { dot: string; text: string }> = {
  healthy: { dot: "bg-success", text: "text-success" },
  processing: { dot: "bg-primary", text: "text-primary" },
  waiting: { dot: "bg-warning", text: "text-warning" },
  error: { dot: "bg-danger", text: "text-danger" },
};

export const connectionColors: Record<string, string> = {
  http: "#2563EB",
  success: "#16A34A",
  event: "#F97316",
  internal: "#7C3AED",
  error: "#DC2626",
};
