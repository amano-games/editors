import * as Dagre from "@dagrejs/dagre";
import { Node, Edge, useNodesInitialized, useReactFlow } from "@xyflow/react";
import { useCallback } from "react";

type LayoutOptions = {
  direction: "TB" | "LR";
  nodeSpacing?: number;
  rankSpacing?: number;
};

export function getLayoutedElements<N extends Node>({
  nodes = [],
  edges = [],
  options,
}: {
  nodes?: N[];
  edges?: Edge[];
  options: LayoutOptions;
}): { nodes: N[]; edges: Edge[] } {
  const { direction, nodeSpacing = 80, rankSpacing = 80 } = options;

  const g = new Dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));

  g.setGraph({
    rankdir: direction,
    nodesep: nodeSpacing,
    ranksep: rankSpacing,
  });

  // edges
  edges.forEach((edge) => {
    g.setEdge(edge.source, edge.target);
  });

  // nodes
  nodes.forEach((node) => {
    const width = node.measured?.width ?? node.width ?? 0;
    const height = node.measured?.height ?? node.height ?? 0;

    g.setNode(node.id, { width, height });
  });

  Dagre.layout(g);

  const layoutedNodes = nodes.map((node) => {
    const { x, y } = g.node(node.id);

    const width = node.measured?.width ?? node.width ?? 0;
    const height = node.measured?.height ?? node.height ?? 0;

    return {
      ...node,
      position: {
        x: x - width / 2,
        y: y - height / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

export function useLayout() {
  const { getNodes, getEdges, setNodes, setEdges, fitView } = useReactFlow();
  const nodesInitialized = useNodesInitialized();

  const layout = useCallback(
    ({
      direction = "TB",
      nodeSpacing = 80,
      rankSpacing = 60,
    }: {
      direction?: "TB" | "LR";
      nodeSpacing?: number;
      rankSpacing?: number;
    }) => {
      if (!nodesInitialized) return;

      const { nodes, edges } = getLayoutedElements({
        nodes: getNodes(),
        edges: getEdges(),
        options: {
          direction,
          nodeSpacing,
          rankSpacing,
        },
      });

      setNodes(nodes);
      setEdges(edges);

      requestAnimationFrame(() => fitView());
    },
    [nodesInitialized]
  );

  return { layout, nodesInitialized };
}
