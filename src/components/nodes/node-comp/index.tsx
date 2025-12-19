import { memo } from "react";
import { Handle, NodeProps, Node, Position } from "@xyflow/react";
import { DynamicIcon, IconName } from "lucide-react/dynamic";

import "./styles.css";

export type NodeComp = Node<
  { icon: IconName; name: string; color?: string },
  "NodeComp"
>;

export const NodeComp = memo(function NodeComp({
  data,
  isConnectable,
}: NodeProps<NodeComp>) {
  const { icon, name, color } = data;
  return (
    <>
      <div className="c-node c-node-comp" style={{ backgroundColor: color }}>
        <header className="c-node-header">
          <DynamicIcon name={icon} />
          <span>{name}</span>
        </header>
      </div>

      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
      />
    </>
  );
});
