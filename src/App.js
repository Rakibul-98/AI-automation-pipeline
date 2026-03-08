import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col justify-center items-center shadow-sm z-10 gap-2">
        <h1 className="text-3xl font-bold font-mono text-gray-800 tracking-wider text-center">
          Chainforge | {" "}
          <span className="text-blue-600">No-Code AI Automation</span>
        </h1>
        <p className="font-serif tracking-wide">Drag, drop, connect - make your automation pipeline</p>
      </header>
      <PipelineToolbar />
      <main className="flex-1 relative">
        <PipelineUI />
      </main>
      <SubmitButton />
    </div>
  );
}

export default App;
