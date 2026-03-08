import { Handle } from "reactflow";

export const BaseNode = ({
  id,
  title,
  children,
  handles = [],
  className,
  style,
}) => {
  return (
    <div
      className={`w-64 h-auto min-h-24 border border-blue-300 rounded-lg p-3 bg-white shadow-xl hover:border-blue-500 transition-colors ${className}`}
      style={style}
    >
      {handles.map((handle, index) => (
        <Handle
          key={handle.id || `${id}-handle-${index}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            background: handle.type === "source" ? "#3b82f6" : "#10b981",
            width: "8px",
            height: "8px",
            ...handle.style,
          }}
        />
      ))}

      <div className="font-bold text-blue-600 mb-1 pb-2 border-b border-blue-200 text-sm">
        <span className="text-sm">{title}</span>
      </div>

      <div>{children}</div>
    </div>
  );
};

export default BaseNode;
