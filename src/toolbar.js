import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="p-4">
      <div className="flex flex-wrap justify-center gap-3 items-center">
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="note" label="Note" />
        <DraggableNode type="color" label="Color" />
        <DraggableNode type="database" label="Database" />
        <DraggableNode type="condition" label="Condition" />
        <DraggableNode type="apiRequest" label="API" />
      </div>
    </div>
  );
};
