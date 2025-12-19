import { memo } from "react";
import { Handle, NodeProps, Node, Position } from "@xyflow/react";
import { DynamicIcon, IconName } from "lucide-react/dynamic";

import "./styles.css";

export type NodeAction = Node<
  { icon: IconName; name: string; color?: string },
  "NodeAction"
>;

export const NodeAction = memo(function NodeAction({
  data,
  isConnectable,
}: NodeProps<NodeAction>) {
  const { icon, name, color } = data;

  return (
    <>
      <div className="c-node c-node-action" style={{ backgroundColor: color }}>
        <header className="c-node-header">
          <DynamicIcon name={icon} />
          <span>{name}</span>
        </header>
      </div>

      <Handle
        type="target"
        position={Position.Bottom}
        isConnectable={isConnectable}
      />
    </>
  );
});
