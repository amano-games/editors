import {
  Edge,
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
} from "@xyflow/react";
import { useCallback, useEffect, useState } from "react";
import { useLayout } from "./utils";
import { BNode } from "components/nodes";
import { nodeTypes } from "./data";

export default function LayoutFlow({
  initialNodes = [],
  initialEdges = [],
}: {
  initialNodes?: BNode[];
  initialEdges?: Edge[];
}) {
  const [nodes, setNodes] = useState<BNode[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const onNodesChange: OnNodesChange<BNode> = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes],
  );
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges],
  );
  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges],
  );

  const { layout, nodesInitialized } = useLayout();
  useEffect(() => {
    if (nodesInitialized) {
      layout({});
    }
  }, [nodesInitialized, layout]);

  useEffect(() => {
    if (nodesInitialized) layout({});
  }, [nodes.length]); // 👈 key part

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      snapToGrid={true}
      fitView
    >
      <Controls />
      <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
    </ReactFlow>
  );
}
