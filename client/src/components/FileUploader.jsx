
import { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export default function FileUploader({ onTextExtracted }) {
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  async function handleFile(file) {
    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "txt", "docx"].includes(extension)) {
      alert("Please upload PDF, TXT or DOCX files.");
      return;
    }

    setLoading(true);

    try {
      let extractedText = "";

      if (extension === "txt") {
        extractedText = await file.text();
      }

      if (extension === "pdf") {
        const buffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({
          data: new Uint8Array(buffer)
        }).promise;

        const pages = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();

          pages.push(
            content.items
              .filter(item => "str" in item)
              .map(item => item.str)
              .join(" ")
          );
        }

        extractedText = pages.join("\n\n");
      }

      if (extension === "docx") {
        const buffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({
          arrayBuffer: buffer
        });

        extractedText = result.value;
      }

      if (!extractedText.trim()) {
        throw new Error("No readable text found in this file.");
      }

      setFileName(file.name);
      onTextExtracted(extractedText);

    } catch (error) {
      alert(error.message || "Unable to read document.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt,.docx"
        hidden
        onChange={e => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <div
        onDragOver={e => e.preventDefault()}
        onDrop={e => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-500 hover:bg-slate-800 transition"
      >
        <Upload className="mx-auto mb-3 text-indigo-400" size={32} />

        <p className="font-semibold">
          Upload your document
        </p>

        <p className="text-sm text-slate-400 mt-2">
          Drag and drop or browse PDF, TXT and DOCX
        </p>

        {loading && (
          <p className="text-indigo-400 mt-3">
            Extracting text...
          </p>
        )}
      </div>

      {fileName && (
        <div className="flex items-center justify-between bg-slate-800 p-3 rounded-lg">
          <div className="flex gap-2 items-center">
            <FileText size={18} className="text-indigo-400" />
            <span className="text-sm">{fileName}</span>
          </div>

          <button
            onClick={() => {
              setFileName("");
              onTextExtracted("");
            }}
          >
            <X size={18} />
          </button>
        </div>
      )}

    </div>
  );
}
