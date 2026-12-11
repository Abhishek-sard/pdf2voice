
import { Headphones, Settings, User } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 px-6 flex items-center justify-between bg-slate-950 border-b border-slate-800 text-white">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Headphones size={22} />
        </div>

        <h1 className="text-xl font-bold tracking-wide">
          Readify
        </h1>
      </div>

      <div className="flex items-center gap-5">
        <button className="text-slate-400 hover:text-white">
          <Settings size={21} />
        </button>

        <button className="text-slate-400 hover:text-white">
          <User size={21} />
        </button>
      </div>
    </header>
  );
}
