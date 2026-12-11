
import { useState } from "react";
import {
  Upload, Play, Pause, RotateCcw,
  FileText, Headphones, Settings,
  Download, SkipBack, SkipForward
} from "lucide-react";

export default function Reader() {
  const [text, setText] = useState("");
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [voices, setVoices] = useState([]);
  const [voice, setVoice] = useState("");

  function loadVoices() {
    const available = window.speechSynthesis.getVoices();
    setVoices(available);
    if (available.length && !voice) {
      setVoice(available[0].name);
    }
  }

  function speak() {
    if (!text.trim()) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = voices.find(v => v.name === voice);

    if (selectedVoice) utterance.voice = selectedVoice;

    utterance.rate = speed;

    utterance.onend = () => setPlaying(false);

    window.speechSynthesis.speak(utterance);
    setPlaying(true);
  }

  function pause() {
    window.speechSynthesis.pause();
    setPlaying(false);
  }

  function resume() {
    window.speechSynthesis.resume();
    setPlaying(true);
  }

  function stop() {
    window.speechSynthesis.cancel();
    setPlaying(false);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between p-5 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-indigo-400">
          Readify
        </h1>

        <div className="flex gap-3">
          <Headphones />
          <Settings />
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-2">
          Text to Speech Reader
        </h2>

        <p className="text-slate-400 mb-8">
          Upload a document or paste your text.
        </p>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between mb-4">
            <h3 className="font-semibold flex gap-2">
              <FileText /> Document editor
            </h3>

            <label className="cursor-pointer flex gap-2 text-indigo-400">
              <Upload size={18} /> Upload
              <input
                type="file"
                accept=".txt"
                hidden
                onChange={async e => {
                  const file = e.target.files?.[0];
                  if (file) setText(await file.text());
                }}
              />
            </label>
          </div>

          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Paste your study material here..."
            className="w-full h-80 bg-slate-950 border border-slate-700 rounded-lg p-4 outline-none focus:border-indigo-500 resize-y"
          />

          <p className="text-sm text-slate-400 mt-2">
            {text.trim() ? text.trim().split(/\s+/).length : 0} words
          </p>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 mt-5">
          <h3 className="font-semibold mb-4">Voice settings</h3>

          <button
            onClick={loadVoices}
            className="text-indigo-400 mb-3"
          >
            Load available voices
          </button>

          <select
            value={voice}
            onChange={e => setVoice(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-950 border border-slate-700 mb-4"
          >
            <option value="">Select voice</option>
            {voices.map(v => (
              <option key={v.name} value={v.name}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>

          <label>Speech speed: {speed}x</label>

          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            className="w-full mt-3"
          />

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={playing ? pause : resume}
              disabled={!text.trim()}
              className="bg-indigo-600 px-5 py-3 rounded-lg flex gap-2 disabled:opacity-50"
            >
              {playing ? <Pause /> : <Play />}
              {playing ? "Pause" : "Resume"}
            </button>

            <button
              onClick={speak}
              disabled={!text.trim()}
              className="bg-emerald-600 px-5 py-3 rounded-lg flex gap-2 disabled:opacity-50"
            >
              <Play /> Start reading
            </button>

            <button
              onClick={stop}
              className="bg-slate-700 px-5 py-3 rounded-lg flex gap-2"
            >
              <RotateCcw /> Stop
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
