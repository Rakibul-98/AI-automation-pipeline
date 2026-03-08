import { useState, useEffect, useRef } from "react";
import { Position, useUpdateNodeInternals } from "reactflow";
import { BaseNode } from "../reusable/BaseNode";

export const TextNode = ({ id, data }) => {
  const updateNodeInternals = useUpdateNodeInternals();
  const [text, setText] = useState(data?.text || "text-input");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map((m) => m[1]))];
    setVariables(uniqueVars);
  }, [text]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables, updateNodeInternals]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [text]);

  const dynamicHandles = [
    ...variables.map((variable, index) => ({
      id: `${id}-${variable}`,
      type: "target",
      position: Position.Left,
      style: { top: `${(index + 1) * (100 / (variables.length + 1))}%` },
    })),
    { id: `${id}-output`, type: "source", position: Position.Right },
  ];

  return (
    <BaseNode id={id} title="Text Node" handles={dynamicHandles}>
      <div className="flex flex-col gap-1">
        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
          Content
        </label>
        <textarea
          ref={textareaRef}
          className="w-full border border-gray-200 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none overflow-hidden bg-gray-50"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={1}
        />
      </div>
    </BaseNode>
  );
};
