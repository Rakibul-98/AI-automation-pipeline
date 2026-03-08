import { useState } from "react";
import { useNodeField } from "../../reusable/hooks";
import BaseNode from "../../reusable/BaseNode";
import { ReusableSelect } from "../../reusable/ui/ReusableSelect";
import ReusableInput from "../../reusable/ui/ReusableInput";
import { Position } from "reactflow";

export const ApiRequestNode = ({ id, data }) => {
  const [url, setUrl] = useNodeField(
    data?.url,
    id,
    "api",
    "url",
    "https://api.example.com",
  );
  const [method, setMethod] = useState(data?.method || "GET");
  return (
    <BaseNode
      id={id}
      title="API Request"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-in` },
        { type: "source", position: Position.Right, id: `${id}-out` },
      ]}
    >
      <ReusableSelect
        label="Method"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        options={[
          { value: "GET", label: "GET" },
          { value: "POST", label: "POST" },
          { value: "PUT", label: "PUT" },
        ]}
      />
      <ReusableInput
        label="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
    </BaseNode>
  );
};
