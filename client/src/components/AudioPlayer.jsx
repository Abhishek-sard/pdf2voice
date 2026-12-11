
import {
  Play,
  Pause,
  Square,
  Headphones
} from "lucide-react";

export default function AudioPlayer({
  text,
  playing,
  setPlaying,
  voice,
  speed
}) {

  function speak() {
    if (!text.trim()) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();

    utterance.voice =
      voices.find(item => item.name === voice) || null;

    utterance.rate = speed;

    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);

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
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-5">

      <h3 className="font-semibold flex items-center gap-2 mb-5">
        <Headphones size={19} />
        Audio Player
      </h3>

      <div className="flex flex-wrap gap-3">

        <button
          onClick={speak}
          disabled={!text.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Play size={18} />
          Start Reading
        </button>

        <button
          onClick={() => {
            if (playing) pause();
            else if (window.speechSynthesis.paused) resume();
          }}
          disabled={!text.trim()}
          className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-5 py-3 rounded-lg flex items-center gap-2"
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
          {playing ? "Pause" : "Resume"}
        </button>

        <button
          onClick={stop}
          className="bg-slate-700 hover:bg-red-600 px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Square size={17} />
          Stop
        </button>

      </div>

      <p className="text-xs text-slate-400 mt-4">
        Browser-based speech playback. Downloadable audio will be added with Piper TTS.
      </p>

    </section>
  );
}
