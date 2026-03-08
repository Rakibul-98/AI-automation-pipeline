import BaseNode from "../../reusable/BaseNode";
import { useNodeField } from "../../reusable/hooks";

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useNodeField(data?.note, id, "note-", "note", "");
  return (
    <BaseNode id={id} title="Note" handles={[]}>
      <textarea
        className="w-full border rounded p-1 text-sm mt-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Enter note..."
      />
    </BaseNode>
  );
};
