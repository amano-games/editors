import { Edge } from "@xyflow/react";
import { BNode, NodeAction, NodeComp, NodeDeco } from "components/nodes";

export const nodeTypes = {
  NodeComp: NodeComp,
  NodeAction: NodeAction,
  NodeDeco: NodeDeco,
};

export const initialNodes: BNode[] = [
  {
    id: "1",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Selector",
      icon: "circle-question-mark",
      color: "rgb(255, 128, 0)",
    },
  },
  {
    id: "2",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Random Weights",
      icon: "scale",
      color: "rgb(255, 128, 0)",
    },
  },
  {
    id: "3",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Sequence",
      icon: "arrow-big-right",
      color: "rgb(255, 128, 0)",
    },
  },
  {
    id: "4",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Sequence",
      icon: "arrow-big-right",
      color: "rgb(255, 128, 0)",
    },
  },
  {
    id: "5",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Sequence",
      icon: "arrow-big-right",
      color: "rgb(255, 128, 0)",
    },
  },
  {
    id: "6",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Sequence",
      icon: "arrow-big-right",
      color: "rgb(255, 128, 0)",
    },
  },
  {
    id: "7",
    type: "NodeComp",
    position: { x: 0, y: 0 },
    data: {
      name: "Sequence",
      icon: "arrow-big-right",
      color: "rgb(255, 128, 0)",
    },
  },
];

export const initialEdges: Edge[] = [
  { id: "1-2", source: "1", target: "2" },
  { id: "2-3", source: "2", target: "3" },
  { id: "2-4", source: "2", target: "4" },
  { id: "2-5", source: "2", target: "5" },
  { id: "2-6", source: "2", target: "6" },
  { id: "2-7", source: "2", target: "7" },
];
