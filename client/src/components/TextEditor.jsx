
import { FileText, Trash2 } from "lucide-react";

export default function TextEditor({ text, setText }) {

  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-5">

      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex gap-2 items-center">
          <FileText size={19} />
          Document Editor
        </h3>

        <button
          onClick={() => setText("")}
          className="text-slate-400 hover:text-red-400 flex gap-2 items-center"
        >
          <Trash2 size={17} />
          Clear
        </button>
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Paste your study materials here or upload a document..."
        className="w-full h-80 bg-slate-950 border border-slate-700 rounded-lg p-4 outline-none focus:border-indigo-500 resize-y text-white"
      />

      <div className="flex justify-between text-sm text-slate-400 mt-3">
        <span>{wordCount} words</span>
        <span>{text.length} characters</span>
      </div>

    </section>
  );
}
