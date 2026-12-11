
import {
  Home,
  FileText,
  Headphones,
  Clock,
  Settings,
  Plus
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 text-white p-5 hidden md:block">

      <button className="w-full bg-indigo-600 hover:bg-indigo-700 p-3 rounded-lg flex items-center justify-center gap-2 mb-8">
        <Plus size={18} />
        New Document
      </button>

      <nav className="space-y-3">

        <a href="/" className="flex items-center gap-3 p-3 rounded-lg bg-slate-800">
          <Home size={19} />
          Home
        </a>

        <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
          <FileText size={19} />
          My Documents
        </a>

        <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
          <Headphones size={19} />
          Audio Library
        </a>

        <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
          <Clock size={19} />
          History
        </a>

        <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800">
          <Settings size={19} />
          Settings
        </a>

      </nav>
    </aside>
  );
}
