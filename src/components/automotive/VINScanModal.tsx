import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../services/soundEngine';
import { Shield, Cpu, Activity, CheckCircle2, Radar } from 'lucide-react';

interface VINScanModalProps {
  isOpen: boolean;
  vin: string;
  onScanComplete: () => void;
  onClose: () => void;
}

export const VINScanModal: React.FC<VINScanModalProps> = ({
  isOpen,
  vin,
  onScanComplete,
  onClose
}) => {
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState("Avtotransport identifikatori aniqlanmoqda...");
  const [hexStream, setHexStream] = useState<string[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      return;
    }

    soundEngine.playScanConfirm();

    // Generate random futuristic telemetry stream
    const chars = '0123456789ABCDEF';
    const stream = Array.from({ length: 6 }).map(() => 
      Array.from({ length: 8 }).map(() => chars[Math.floor(Math.random() * chars.length)]).join('')
    );
    setHexStream(stream);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 3;
        if (next < 30) {
          setStageText("YHXX va Yagona Davlat Shlyuzi bilan bog'lanmoqda...");
        } else if (next < 65) {
          setStageText("Hamkor ustaxonalarning ta'mirlash jurnallari tahlil qilinmoqda...");
        } else if (next < 90) {
          setStageText("Mustaqil ekspertiza va bo'yoq xaritasi birlashtirilmoqda...");
        } else if (next >= 100) {
          clearInterval(interval);
          setStageText("Hisobot muvaffaqiyatli tayyorlandi!");
          setTimeout(() => {
            onScanComplete();
          }, 350);
          return 100;
        }
        return next;
      });
    }, 45);

    return () => {
      clearInterval(interval);
    };
  }, [isOpen, onScanComplete]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-lg bg-[#070d1e] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(6,182,212,0.3)] relative overflow-hidden space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated Laser Beam */}
        <div className="pointer-events-none absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] animate-laser-scan z-20" />

        {/* Subtle Background Perspective Grid */}
        <div className="absolute inset-0 perspective-grid opacity-30 pointer-events-none" />

        {/* Top HUD Status */}
        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wider font-mono">
                AUTO INTELLIGENCE SCAN
              </h3>
              <p className="text-[11px] text-cyan-400/80 font-mono">
                TELEMETRY PROTOCOL v4.2
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-500/30">
            {progress}%
          </span>
        </div>

        {/* Central Radar & Target Display */}
        <div className="relative py-6 flex flex-col items-center justify-center z-10">
          {/* Circular Radar Visual */}
          <div className="w-36 h-36 rounded-full border border-cyan-500/25 relative flex items-center justify-center bg-cyan-950/20 shadow-[inset_0_0_20px_rgba(6,182,212,0.15)]">
            <div className="w-24 h-24 rounded-full border border-dashed border-cyan-500/30 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border border-cyan-500/50 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-ping" />
              </div>
            </div>

            {/* Rotating radar sweep arm */}
            <div className="absolute inset-0 rounded-full overflow-hidden animate-radar-sweep pointer-events-none">
              <div 
                className="w-1/2 h-1/2 origin-bottom-right"
                style={{
                  background: 'linear-gradient(45deg, rgba(34,211,238,0.4) 0%, transparent 70%)'
                }}
              />
            </div>
          </div>

          {/* Target VIN Display */}
          <div className="mt-5 text-center space-y-1">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Tekshirilayotgan VIN</span>
            <div className="font-mono text-base font-extrabold text-cyan-300 tracking-widest bg-cyan-950/40 px-4 py-1.5 rounded-xl border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
              {vin || 'Z7T350LC0P1234567'}
            </div>
          </div>
        </div>

        {/* Hex Data Stream Simulator */}
        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-cyan-400/60 bg-black/50 p-3 rounded-xl border border-white/5">
          {hexStream.map((chunk, i) => (
            <div key={i} className="flex justify-between">
              <span>0x{chunk.slice(0, 4)}:</span>
              <span className="text-cyan-200/90">{chunk.slice(4)}</span>
            </div>
          ))}
        </div>

        {/* Dynamic Progress Bar */}
        <div className="space-y-2 relative z-10">
          <div className="w-full h-2 bg-gray-950 rounded-full overflow-hidden border border-cyan-500/20 p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 rounded-full transition-all duration-75 shadow-[0_0_10px_#22d3ee]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-xs text-gray-300 font-medium">
            {stageText}
          </p>
        </div>
      </div>
    </div>
  );
};
