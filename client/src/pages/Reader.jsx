
import { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import FileUploader from "../components/FileUploader";
import TextEditor from "../components/TextEditor";
import VoiceSelector from "../components/VoiceSelector";
import AudioPlayer from "../components/AudioPlayer";

export default function Reader() {
  const [text, setText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [voice, setVoice] = useState(null);
  const [speed, setSpeed] = useState(1);

  // Receive extracted text from uploaded files
  const handleTextExtracted = (extractedText, file) => {
    setText(extractedText);
    setSelectedFile(file || null);
  };

  // Update text editor
  const handleTextChange = (value) => {
    setText(value);
  };

  // Clear the document
  const handleClear = () => {
    setText("");
    setSelectedFile(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Header */}
      <Header />

      <div className="flex min-h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 md:p-8">
          <div className="mx-auto max-w-6xl">
            {/* Page Heading */}
            <div className="mb-8">
              <p className="mb-2 text-sm font-medium text-indigo-600">
                READIFY AUDIO READER
              </p>

              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Turn your documents into audio
              </h1>

              <p className="mt-2 text-slate-500">
                Upload a document or paste your text and listen to it.
              </p>
            </div>

            {/* Upload Section */}
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4">
                <h2 className="text-lg font-semibold">
                  Upload your document
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Supported formats: PDF, TXT and DOCX
                </p>
              </div>

              <FileUploader
                onTextExtracted={handleTextExtracted}
              />
            </section>

            {/* Document Editor */}
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">
                    Text editor
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Edit your text before converting it into speech.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
                >
                  Clear text
                </button>
              </div>

              {selectedFile && (
                <div className="mb-3 rounded-lg bg-indigo-50 px-3 py-2 text-sm text-indigo-700">
                  Selected file: {selectedFile.name}
                </div>
              )}

              <TextEditor
                text={text}
                onChange={handleTextChange}
              />
            </section>

            {/* Voice Settings */}
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold">
                Voice settings
              </h2>

              <VoiceSelector
                voice={voice}
                setVoice={setVoice}
                speed={speed}
                setSpeed={setSpeed}
              />
            </section>

            {/* Audio Player */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold">
                Audio player
              </h2>

              <AudioPlayer
                text={text}
                voice={voice}
                speed={speed}
              />
            </section>

            {/* Footer */}
            <footer className="mt-8 text-center text-sm text-slate-400">
              Readify — Listen to your documents, anytime.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
