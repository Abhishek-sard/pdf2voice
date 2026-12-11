
import { useEffect, useState } from "react";
import { Volume2 } from "lucide-react";

export default function VoiceSelector({
  voice,
  setVoice,
  speed,
  setSpeed
}) {
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    function loadVoices() {
      const available = window.speechSynthesis.getVoices()
        .filter(item => item.lang.toLowerCase().startsWith("en"));

      setVoices(available);

      if (available.length && !voice) {
        setVoice(available[0].name);
      }
    }

    loadVoices();

    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-5">

      <h3 className="font-semibold flex items-center gap-2 mb-5">
        <Volume2 size={19} />
        Voice Settings
      </h3>

      <label className="block text-sm mb-2 text-slate-300">
        Select English Voice
      </label>

      <select
        value={voice}
        onChange={e => setVoice(e.target.value)}
        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3"
      >
        <option value="">Select voice</option>

        {voices.map(item => (
          <option key={item.name} value={item.name}>
            {item.name} ({item.lang})
          </option>
        ))}
      </select>

      <div className="mt-6">

        <div className="flex justify-between text-sm mb-3">
          <label>Reading Speed</label>
          <span className="text-indigo-400">{speed}x</span>
        </div>

        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speed}
          onChange={e => setSpeed(Number(e.target.value))}
          className="w-full accent-indigo-500"
        />

      </div>

    </section>
  );
}
