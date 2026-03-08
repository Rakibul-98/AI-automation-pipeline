import { Position } from "reactflow";
import { BaseNode } from "../reusable/BaseNode";
import ReusableInput from "../reusable/ui/ReusableInput";
import { ReusableSelect } from "../reusable/ui/ReusableSelect";
import { useIOState } from "../reusable/hooks";

export const OutputNode = ({ id, data }) => {
  const { name, setName, type, setType } = useIOState(id, data, "output");

  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-value`,
    },
  ];

  const typeOptions = [
    { value: "Text", label: "Text" },
    { value: "Image", label: "Image" },
  ];

  return (
    <BaseNode id={id} title="Output" handles={handles} className="">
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
