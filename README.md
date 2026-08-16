# SAVDS Studio — MVP

Plataforma local para crear diagramas de arquitectura de software con
componentes reutilizables, drag & drop, conectores semánticos por color,
persistencia y exportación a PNG.

Este es el **MVP (Fase 1)** de la especificación completa. Corre 100% en
localhost: front (Vite + React + React Flow) y back (Express + almacenamiento
en archivos JSON).

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
cd savds-studio
npm install
```

Esto instala las dependencias de `apps/web` y `apps/server` vía npm workspaces.

## Correr en desarrollo

En dos terminales (o usa `npm run dev` en la raíz para levantar ambos):

```bash
# Terminal 1 — backend (puerto 4000)
npm run dev:server

# Terminal 2 — frontend (puerto 5173)
npm run dev:web
```

Abrí **http://localhost:5173**

El frontend proxea `/api/*` hacia `http://localhost:4000` (configurado en
`apps/web/vite.config.ts`), así que no hay que lidiar con CORS en desarrollo.

## Qué incluye este MVP

- **Canvas** (React Flow): pan/zoom, minimapa, controles.
- **Sidebar de componentes**: 13 componentes seed (User, Cloud, API Gateway,
  Auth Service, Microservice, Worker, PostgreSQL, MongoDB, Redis, RabbitMQ,
  Kafka, External API, Notification Service) — arrastrables al canvas.
- **Nodo custom (`ServiceNode`)**: card con icono, título, subtítulo, badge de
  status (healthy/processing/waiting/error) — mismo lenguaje visual de tu
  imagen de referencia.
- **Conectores semánticos**: elegís el tipo de conexión activa en el toolbar
  (HTTP azul / Success verde / Event naranja / Internal violeta / Error rojo)
  y cada línea que dibujás toma ese color.
- **Persistencia**: botón "Save" guarda el diagrama como JSON vía la API
  (`apps/server/data/*.json`). Es tu DSL: `{ id, name, nodes, edges }`.
- **Exportación PNG**: botón "Export PNG" descarga el canvas actual como
  imagen usando `html-to-image`.
- **Design tokens** ya cargados en `tailwind.config.js` (colores, radios,
  sombra) exactamente como los definiste en la spec.

## Estructura

```
savds-studio/
├── apps/
│   ├── web/          # Frontend: React + React Flow + Tailwind
│   │   └── src/
│   │       ├── components/       # Canvas, Sidebar, Toolbar, nodes, edges
│   │       ├── data/              # componentLibrary.ts (paleta + colores)
│   │       ├── lib/               # api.ts (cliente REST), exportImage.ts
│   │       └── types/             # DSL compartido (diagram.ts)
│   └── server/        # Backend: Express + almacenamiento en archivos
│       └── src/
│           ├── routes/diagrams.ts
│           ├── storage/fileStorage.ts
│           └── types.ts           # DSL: Diagram, DiagramNodeData, etc.
└── README.md
```

## DSL (formato de diagrama)

Cada diagrama se guarda como:

```json
{
  "id": "abc123xyz9",
  "name": "Bus Ticket Purchase System",
  "nodes": [
    {
      "id": "node_1",
      "type": "service",
      "position": { "x": 100, "y": 200 },
      "data": {
        "title": "API Gateway",
        "subtitle": "Routing & Rate Limiting",
        "status": "healthy",
        "category": "gateway",
        "emoji": "🛡️"
      }
    }
  ],
  "edges": [
    {
      "id": "edge_1",
      "source": "node_1",
      "target": "node_2",
      "type": "colored",
      "data": { "kind": "http" }
    }
  ]
}
```

Esto es compatible 1:1 con lo que pediste en tu spec (`component.type`,
`title`, `status`, `connections`) — solo adaptado al formato nativo de nodes/
edges de React Flow para que el canvas lo consuma directo sin transformación.

## Roadmap — qué falta para llegar a la spec completa

Este MVP cubre los módulos **2 (Component Library — seed)**, **3 (Diagram
Engine)** y parte del **11 (Export — PNG)** de tu spec. Lo que sigue, en
orden de impacto:

### Fase 2 — DSL completo + Templates
- Importar/exportar YAML además de JSON.
- Panel de propiedades (editar título, subtítulo, status, tags de un nodo
  seleccionado) — hoy solo se puede arrastrar y conectar.
- Galería de templates (Microservices, Event-Driven, Kubernetes, CI/CD) que
  precargan un diagrama de ejemplo.
- Ampliar `componentLibrary.ts` con el resto de tu lista (GitHub Actions,
  Terraform, Vault, Prometheus, Grafana, IAM, WAF, CDN, etc.) — es solo
  agregar entradas al array, la arquitectura ya lo soporta.

### Fase 3 — Auto-layout
- Integrar `dagre` o `elkjs` (ambos tienen bindings oficiales para React
  Flow) para el botón "Auto Layout" que reordene nodos según el flujo
  User → Edge → Gateway → Auth → Services → Messaging → Persistence →
  External.

### Fase 4 — AI Assistant
- Endpoint `POST /api/ai/generate` en el backend que reciba una descripción
  en texto y devuelva un `Diagram` JSON usando la API de Claude (tool use /
  structured output). El frontend lo consume igual que "Save/Load".
- "Explain architecture", "Suggest improvements", "Detect missing
  components" son variaciones del mismo patrón: prompt + diagrama actual →
  respuesta estructurada.

### Fase 5 — Persistencia real + Export avanzado
- Migrar `fileStorage.ts` a PostgreSQL (Prisma es buen fit, mismo shape de
  DSL como columnas JSONB para nodes/edges).
- Exportar a SVG, PDF, Mermaid, Draw.io — cada uno es un adaptador que lee el
  mismo DSL y lo transforma; no toca el canvas ni el modelo de datos.

### Fase 6 — Colaboración
- WebSockets (o Yjs/CRDT) para edición en tiempo real, historial de
  versiones.

La idea de esta arquitectura es que **cada fase es aditiva**: el DSL
(`{nodes, edges}`) no cambia de forma, solo se enriquece, así que nada de lo
construido en el MVP se reescribe — se extiende.
