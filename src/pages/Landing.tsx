import React, { useState } from 'react';
import { 
  Shield, 
  Search, 
  Wrench, 
  Award, 
  ArrowRight, 
  Lock, 
  Car, 
  Cpu, 
  Activity, 
  Sparkles, 
  CheckCircle2, 
  UserCheck, 
  ShieldCheck, 
  Compass
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { TiltCard } from '../components/automotive/TiltCard';
import { CountUpNumber } from '../components/automotive/CountUpNumber';
import { VINScanModal } from '../components/automotive/VINScanModal';
import { selectVehicle } from '../services/vehicleStore';
import { soundEngine } from '../services/soundEngine';

interface LandingProps {
  onNavigate: (route: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  const [vinQuery, setVinQuery] = useState('');
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vinQuery.trim()) {
      alert("Iltimos, VIN kod yoki davlat raqamini kiriting");
      return;
    }
    soundEngine.playButtonClick();
    setIsScanModalOpen(true);
  };

  const handleScanFinished = () => {
    selectVehicle(vinQuery);
    setIsScanModalOpen(false);
    onNavigate('report');
  };

  const handleRoleSelect = (route: string) => {
    soundEngine.playRoleSelect();
    onNavigate(route);
  };

  const sampleVins = [
    { label: 'Z7T350LC0P1234567', name: 'Cobalt (2023)' },
    { label: 'XW7ZZZAE0NK889214', name: 'Kia K5 (2022)' },
    { label: '1FACP43N8WF109823', name: 'BYD Song Plus (2024)' }
  ];

  return (
    <div className="relative space-y-20 pb-28 overflow-hidden">
      {/* Ambient Glowing Orbs Background */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-cyan-500/15 rounded-full blur-[140px] animate-float-slow" />
      <div className="pointer-events-none absolute top-[30%] -left-32 w-[500px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] animate-float-delayed" />
      <div className="pointer-events-none absolute top-[60%] -right-32 w-[550px] h-[450px] bg-blue-500/10 rounded-full blur-[130px] animate-float-slow" />

      {/* Perspective Grid Layer */}
      <div className="pointer-events-none absolute inset-0 perspective-grid opacity-60" />

      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 pb-12 px-4 lg:px-8 z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Farg'ona Valley Pilot Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_20px_rgba(34,211,238,0.2)] animate-pulse">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span>Farg‘ona Vodiysi Pilot Loyihasi (Farg‘ona, Andijon, Namangan)</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Avtomobil Tarixi va <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 drop-shadow-[0_0_35px_rgba(34,211,238,0.35)]">
                Intellektual Tahlil
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              O‘zbekistonda avtomobil sotib olishda shaffoflik: haqiqiy probeg, bo‘yalgan detallar, texnik xizmatlar va mustaqil ekspert xulosasini soniyalarda oling.
            </p>
          </div>

          {/* Futuristic VIN Search Panel */}
          <div className="max-w-3xl mx-auto">
            <div className="glass-futuristic rounded-3xl p-3 sm:p-5 border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(34,211,238,0.15)] relative">
              <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400" />
                  <input
                    type="text"
                    placeholder="17 xonali VIN kod yoki Davlat raqami (masalan: 40A777BA)"
                    value={vinQuery}
                    onChange={(e) => setVinQuery(e.target.value.toUpperCase())}
                    className="w-full pl-12 pr-4 py-3.5 bg-black/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm sm:text-base font-mono uppercase tracking-wider transition shadow-inner"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-tactile-3d px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer transition select-none shrink-0"
                >
                  <span>Hisobotni Olish</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>
              </form>

              {/* Sample VIN Chips */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-3 mt-3 border-t border-white/10 text-xs">
                <span className="text-slate-400 font-medium">Namunaviy test:</span>
                {sampleVins.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setVinQuery(s.label);
                      soundEngine.playHoverTick();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 font-mono text-[11px] transition cursor-pointer"
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3D Statistics Cards with Count-up */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-10">
            <TiltCard glowColor="cyan" className="p-5 text-center space-y-1">
              <div className="text-2xl sm:text-4xl font-extrabold text-cyan-400 font-mono">
                <CountUpNumber target={12400} suffix="+" />
              </div>
              <p className="text-xs text-slate-300 font-medium">Tekshirilgan Avtomobillar</p>
              <span className="text-[10px] text-slate-500 block">Farg'ona, Andijon, Namangan</span>
            </TiltCard>

            <TiltCard glowColor="blue" className="p-5 text-center space-y-1">
              <div className="text-2xl sm:text-4xl font-extrabold text-sky-400 font-mono">
                <CountUpNumber target={45} suffix="+" />
              </div>
              <p className="text-xs text-slate-300 font-medium">Hamkor Ustaxonalar</p>
              <span className="text-[10px] text-slate-500 block">Sertifikatlangan servislar</span>
            </TiltCard>

            <TiltCard glowColor="violet" className="p-5 text-center space-y-1">
              <div className="text-2xl sm:text-4xl font-extrabold text-indigo-300 font-mono">
                <CountUpNumber target={99.8} decimals={1} suffix="%" />
              </div>
              <p className="text-xs text-slate-300 font-medium">Ma'lumot Aniqligi</p>
              <span className="text-[10px] text-slate-500 block">Hujjatli tasdiq</span>
            </TiltCard>

            <TiltCard glowColor="emerald" className="p-5 text-center space-y-1">
              <div className="text-2xl sm:text-4xl font-extrabold text-emerald-400">
                3 Viloyat
              </div>
              <p className="text-xs text-slate-300 font-medium">Hududiy Qamrov</p>
              <span className="text-[10px] text-slate-500 block">Vodiy pilot bosqichi</span>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 3D Role Selection Cards */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8 relative z-10">
        <div className="text-center space-y-2">
          <Badge variant="accent">Ekotizim Rollari</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Platforma Ishtirokchilari Uchun Yechimlar
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            O'z maqomingizga mos professional kabinetni tanlang va qulayliklardan foydalaning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Xaridor */}
          <TiltCard 
            glowColor="cyan"
            className="p-6 space-y-4 cursor-pointer group flex flex-col justify-between"
            onClick={() => handleRoleSelect('buyer')}
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] group-hover:scale-110 transition duration-300">
                <Car className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                  Xaridor Kabineti
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  Mashina sotib olishdan oldin haqiqiy probeg, avariyalar va ta'mirlash tarixini tekshiring.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-cyan-400">
              <span>Kirish</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </TiltCard>

          {/* Card 2: Avtomobil egasi */}
          <TiltCard 
            glowColor="blue"
            className="p-6 space-y-4 cursor-pointer group flex flex-col justify-between"
            onClick={() => handleRoleSelect('owner')}
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shadow-[0_0_20px_rgba(96,165,250,0.2)] group-hover:scale-110 transition duration-300">
                <UserCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition">
                  Avtomobil Egasi
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  O'z mashinangiz elektron servis kitobchasini yuriting va sotishda bozor qiymatini oshiring.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-sky-400">
              <span>Kirish</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </TiltCard>

          {/* Card 3: Ustaxona */}
          <TiltCard 
            glowColor="emerald"
            className="p-6 space-y-4 cursor-pointer group flex flex-col justify-between"
            onClick={() => handleRoleSelect('workshop')}
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] group-hover:scale-110 transition duration-300">
                <Wrench className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                  Ustaxona Paneli
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  Bajarilgan ishlarni elektron buyurtmalar orqali tasdiqlang va mijozlar ishonchini qozoning.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-emerald-400">
              <span>Boshqaruv</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </TiltCard>

          {/* Card 4: Mustaqil Ekspert */}
          <TiltCard 
            glowColor="violet"
            className="p-6 space-y-4 cursor-pointer group flex flex-col justify-between"
            onClick={() => handleRoleSelect('expert')}
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shadow-[0_0_20px_rgba(129,140,248,0.2)] group-hover:scale-110 transition duration-300">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition">
                  Mustaqil Ekspert
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  9-yo'nalishli diagnostika bayonnomasi tuzing va elektron raqamli imzo bilan tasdiqlang.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-indigo-400">
              <span>Ekspertiza</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Privacy Guarantee Banner */}
      <section className="max-w-5xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="glass-futuristic rounded-3xl p-6 sm:p-8 border border-cyan-500/20 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.25)]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">Qat'iy Maxfiylik va Xavfsizlik</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  JSHSHIR va pasport ma'lumotlari saqlanmaydi. Faqat avtomobilning texnik parametrlari yuritiladi.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('search')}
              className="btn-tactile-secondary px-5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-cyan-300 hover:text-white transition whitespace-nowrap cursor-pointer shrink-0"
            >
              VIN Qidiruvga O'tish
            </button>
          </div>
        </div>
      </section>

      {/* Futuristic VIN Scan Simulation Modal */}
      <VINScanModal
        isOpen={isScanModalOpen}
        vin={vinQuery}
        onScanComplete={handleScanFinished}
        onClose={() => setIsScanModalOpen(false)}
      />
    </div>
  );
};
