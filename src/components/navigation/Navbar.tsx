import React, { useEffect, useState } from 'react';
import { Shield, Bell, Search, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { Button } from '../ui/Button';
import { soundEngine } from '../../services/soundEngine';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onToggleSidebar?: () => void;
  userRole?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onToggleSidebar
}) => {
  const [soundEnabled, setSoundEnabled] = useState(soundEngine.isSoundEnabled());
  const [note, setNote] = useState(() => {
    try { return localStorage.getItem('navbar_note') ?? ''; } catch { return ''; }
  });
  const [draft, setDraft] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteError, setNoteError] = useState('');

  useEffect(() => {
    if (!noteOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNoteOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [noteOpen]);

  const saveNote = (event: React.FormEvent) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    try {
      localStorage.setItem('navbar_note', value);
      setNote(value);
      setNoteOpen(false);
      setNoteError('');
    } catch { setNoteError('Matnni saqlab bo‘lmadi.'); }
  };

  const clearNote = () => {
    try {
      localStorage.removeItem('navbar_note');
      setNote('');
      setDraft('');
      setNoteError('');
    } catch { setNoteError('Matnni o‘chirib bo‘lmadi.'); }
  };

  useEffect(() => {
    return soundEngine.subscribe((val) => {
      setSoundEnabled(val);
    });
  }, []);

  const handleSoundToggle = () => {
    const next = soundEngine.toggleSound();
    setSoundEnabled(next);
  };

  const handleNavClick = (route: string) => {
    soundEngine.playButtonClick();
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-futuristic border-b border-white/10 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundEngine.playHoverTick();
              onToggleSidebar?.();
            }}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition"
            aria-label="Menyu"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div 
            onClick={() => handleNavClick('landing')} 
            onMouseEnter={() => soundEngine.playHoverTick()}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.35)] group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition duration-300">
              <Shield className="w-5 h-5 text-slate-950 font-bold" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-wider text-white">
                AUTO HISTORY <span className="text-cyan-400 font-mono">UZ</span>
              </h1>
              <p className="text-[10px] text-cyan-400/80 uppercase tracking-widest hidden sm:block font-mono">
                Vodiy Pilot • Intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Quick Nav Links for Desktop */}
        <nav className="hidden md:flex items-center gap-1 bg-black/40 p-1.5 rounded-2xl border border-white/10 shadow-inner">
          <button
            onClick={() => handleNavClick('landing')}
            onMouseEnter={() => soundEngine.playHoverTick()}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              currentRoute === 'landing' 
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.35)]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Bosh Sahifa
          </button>
          <button
            onClick={() => handleNavClick('search')}
            onMouseEnter={() => soundEngine.playHoverTick()}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              currentRoute === 'search' 
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.35)]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            VIN Qidirish
          </button>
          <button
            onClick={() => handleNavClick('buyer')}
            onMouseEnter={() => soundEngine.playHoverTick()}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              currentRoute === 'buyer' 
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.35)]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Xaridor Kabineti
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Web Audio API Sound Toggle (Prompt 9) */}
          <button
            onClick={handleSoundToggle}
            onMouseEnter={() => soundEngine.playHoverTick()}
            title={soundEnabled ? "Ovozni o'chirish" : "Ovozni yoqish"}
            className={`p-2.5 rounded-xl border transition cursor-pointer ${
              soundEnabled
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                : 'bg-white/5 border-white/10 text-slate-500 hover:text-slate-300'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <PWAInstallButton />

          <button 
            onClick={() => {
              soundEngine.playHoverTick();
              alert("Yangi bildirishnomalar mavjud emas.");
            }}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
          </button>

          {note ? (
            <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <span className="max-w-40 truncate text-sm text-cyan-300">{note}</span>
              <button type="button" onClick={clearNote} aria-label="Matnni o‘chirish"
                className="rounded-lg p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Button variant="outline" size="sm"
              onClick={() => { setDraft(''); setNoteError(''); setNoteOpen(true); }}
              className="inline-flex border-cyan-500/30 hover:border-cyan-400 text-cyan-300 hover:bg-cyan-500/10">
              Kirish
            </Button>
          )}
          {noteError && !noteOpen && <span role="alert" className="text-xs text-red-400">{noteError}</span>}
        </div>
      </div>
      {noteOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4"
          onClick={() => setNoteOpen(false)}>
          <section role="dialog" aria-modal="true" aria-labelledby="navbar-note-title"
            onClick={event => event.stopPropagation()}
            className="w-full max-w-sm glass-futuristic rounded-2xl border border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="navbar-note-title" className="font-bold text-white">Matn qo‘shish</h2>
              <button type="button" onClick={() => setNoteOpen(false)} aria-label="Yopish"
                className="p-1 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={saveNote} className="space-y-4">
              <input autoFocus required value={draft} onChange={event => setDraft(event.target.value)}
                aria-label="Telefon raqam"
                placeholder="+998 90 000 00 00"
                className="w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-white" />
              {noteError && <p role="alert" className="text-sm text-red-400">{noteError}</p>}
              <Button type="submit" variant="primary" className="w-full">Saqlash</Button>
            </form>
          </section>
        </div>
      )}
    </header>
  );
};
