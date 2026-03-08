import { Position } from "reactflow";
import BaseNode from "../../reusable/BaseNode";
import { useNodeField } from "../../reusable/hooks";
import ReusableInput from "../../reusable/ui/ReusableInput";

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useNodeField(
    data?.condition,
    id,
    "condition",
    "condition",
    "x > 10",
  );
  return (
    <BaseNode
      id={id}
      title="Condition"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-in` },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-true`,
          style: { top: "30%", background: "#10b981" },
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-false`,
          style: { top: "70%", background: "#ef4444" },
        },
      ]}
    >
      <ReusableInput
        label="If"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
      />
      <div className="flex justify-between text-[10px] font-bold mt-2">
        <span className="text-green-600">TRUE</span>
        <span className="text-red-600">FALSE</span>
      </div>
    </BaseNode>
  );
};
