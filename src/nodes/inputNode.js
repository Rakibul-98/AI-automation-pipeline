import { Position } from "reactflow";
import { BaseNode } from "../reusable/BaseNode";
import ReusableInput from "../reusable/ui/ReusableInput";
import { ReusableSelect } from "../reusable/ui/ReusableSelect";
import { useIOState } from "../reusable/hooks";

export const InputNode = ({ id, data }) => {
  const { name, setName, type, setType } = useIOState(id, data, "input");

  const handles = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
    },
  ];

  const typeOptions = [
    { value: "Text", label: "Text" },
    { value: "File", label: "File" },
  ];

  return (
    <BaseNode id={id} title="Input" handles={handles}>
      <ReusableInput
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <ReusableSelect
        label="Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
        options={typeOptions}
      />
    </BaseNode>
  );
};
