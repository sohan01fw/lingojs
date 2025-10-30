import { run } from "lingo-core";
import { useState } from "react";

export default function App() {
  const [code, setCode] = useState("// Write some Lingo.js code here...");
  const [output, setOutput] = useState("");

  const runCode = () => {
    // Placeholder — replace with your Lingo.js interpreter later
    const result = run({ code });
    setOutput(`Output: ${result}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#242424] text-gray-100 p-4 transition-colors duration-300">
      <div className="w-full max-w-5xl bg-[#1a1a1a]/70 backdrop-blur-md rounded-2xl shadow-xl border border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-indigo-400">
            Lingo.js Playground
          </h1>
          <button
            onClick={runCode}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors"
          >
            Run ▶
          </button>
        </div>

        {/* Editor + Output */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Editor */}
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-72 md:h-[500px] bg-transparent text-sm font-mono p-4 outline-none resize-none border-r border-gray-700 focus:ring-0"
          />

          {/* Output */}
          <pre className="w-full h-72 md:h-[500px] p-4 text-sm font-mono bg-black/40 overflow-auto">
            {output || "// Output will appear here..."}
          </pre>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-6 text-xs text-gray-500">
        Built with <span className="text-indigo-400">TailwindCSS</span> + React
        ⚡
      </p>
    </div>
  );
}
