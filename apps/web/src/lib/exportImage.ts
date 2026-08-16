import { toPng } from "html-to-image";
import { getRectOfNodes, getTransformForBounds, type ReactFlowInstance } from "reactflow";

export async function exportDiagramAsPng(
  flowWrapper: HTMLElement,
  rf: ReactFlowInstance,
  filename = "diagram.png"
) {
  const nodes = rf.getNodes();
  if (nodes.length === 0) return;

  const bounds = getRectOfNodes(nodes);
  const width = bounds.width + 200;
  const height = bounds.height + 200;
  const transform = getTransformForBounds(bounds, width, height, 0.5, 2);

  const viewport = flowWrapper.querySelector(".react-flow__viewport") as HTMLElement;

  const dataUrl = await toPng(viewport, {
    backgroundColor: "#F8FAFC",
    width,
    height,
    style: {
      width: `${width}px`,
      height: `${height}px`,
      transform: `translate(${transform[0]}px, ${transform[1]}px) scale(${transform[2]})`,
    },
  });

  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}
