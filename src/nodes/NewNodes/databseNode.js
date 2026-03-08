import { Position } from "reactflow";
import { useNodeField } from "../../reusable/hooks";
import BaseNode from "../../reusable/BaseNode";
import ReusableInput from "../../reusable/ui/ReusableInput";

export const DatabaseNode = ({ id, data }) => {
  const [query, setQuery] = useNodeField(
    data?.query,
    id,
    "db-",
    "query",
    "SELECT * FROM table",
  );
  return (
    <BaseNode
      id={id}
      title="Database"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-in` },
        { type: "source", position: Position.Right, id: `${id}-out` },
      ]}
    >
      <ReusableInput
        label="SQL Query"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </BaseNode>
  );
};
