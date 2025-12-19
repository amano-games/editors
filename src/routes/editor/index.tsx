import { createFileRoute } from "@tanstack/react-router";
import { ReactFlowProvider } from "@xyflow/react";
import Editor from "components/editor";
import { initialEdges, initialNodes } from "components/editor/data";

export const Route = createFileRoute("/editor/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <ReactFlowProvider>
      <Editor initialNodes={initialNodes} initialEdges={initialEdges} />
    </ReactFlowProvider>
  );
}
