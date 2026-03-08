import { Position } from "reactflow";
import { useNodeField } from "../../reusable/hooks";
import BaseNode from "../../reusable/BaseNode";

export const ColorNode = ({ id, data }) => {
  const [color, setColor] = useNodeField(
    data?.color,
    id,
    "color-",
    "color",
    "#4a90e2",
  );
  return (
    <BaseNode
      id={id}
      title="Color"
      handles={[{ type: "source", position: Position.Right, id: `${id}-out` }]}
    >
      <input
        type="color"
        className="w-full h-10 mt-2"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
    </BaseNode>
  );
};
