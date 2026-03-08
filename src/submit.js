// submit.js
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import Swal from "sweetalert2";
import { useState } from "react";

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      const response = await fetch("https://ai-automation-pipeline-server.onrender.com/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error("Failed to parse pipeline");
      }

      const result = await response.json();

      Swal.fire({
        title: "Pipeline Analysis",
        html: `
          <div style="text-align: left;">
            <p><strong>Nodes:</strong> ${result.num_nodes}</p>
            <p><strong>Edges:</strong> ${result.num_edges}</p>
            <p><strong>Is DAG:</strong> ${result.is_dag ? "✅ Yes" : "❌ No"}</p>
          </div>
        `,
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6",
      });
    } catch (error) {
      console.error("Error submitting pipeline:", error);

      Swal.fire({
        title: "Submission Error",
        text: "Error submitting pipeline. Make sure the backend is running.",
        icon: "error",
        confirmButtonText: "OK",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute w-full bottom-0 flex items-center justify-center md:p-3 md:border-t border-gray-200 md:bg-white">
      <button
        className={`${loading ? "bg-blue-300" : "bg-blue-500"} px-8 py-1.5 rounded text-white font- mb-2 md:mb-0`}
        disabled={loading}
        type="submit"
        onClick={handleSubmit}
      >
        {loading ? "Submitting" : "Submit"}
      </button>
    </div>
  );
};
