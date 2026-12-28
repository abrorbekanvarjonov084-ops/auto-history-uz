import React, { useState } from 'react';
import { Search, Shield, Car, CheckCircle2, ArrowRight, History, AlertTriangle, Sparkles, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { getSearches, selectVehicle } from '../services/vehicleStore';
import { vinService } from '../services/vinService';

interface VehicleSearchProps {
  onNavigate: (route: string) => void;
}

export const VehicleSearch: React.FC<VehicleSearchProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>(getSearches);

  const suggestions = [
    { label: 'Z7T350LC0P1234567', desc: 'Chevrolet Cobalt (2023) — Farg‘ona' },
    { label: 'XW7ZZZAE0NK889214', desc: 'Kia K5 (2022) — Andijon' },
    { label: '1FACP43N8WF109823', desc: 'BYD Song Plus (2024) — Namangan' }
  ];

  const handleSearch = (searchQuery: string) => {
    const normalized = searchQuery.trim().toUpperCase();
    if (!normalized) {
      setValidationError("Iltimos, VIN kod yoki davlat raqamini kiriting.");
      return;
    }

    const compact = normalized.replace(/[\s-]/g, '');
    const plate = /^[0-9]{2}[A-Z][0-9]{3}[A-Z]{2}$/.test(compact);
    if (!plate && !vinService.validate(compact).isValid) {
      setValidationError("17 belgili VIN yoki to‘g‘ri davlat raqamini kiriting.");
      return;
    }

    setValidationError('');
    setIsSearching(true);

    try {
      selectVehicle(compact);
      setSearchHistory(getSearches());
    } catch {
      setIsSearching(false);
      setValidationError("Qidiruv tarixini saqlab bo‘lmadi.");
      return;
    }

    setTimeout(() => {
      setIsSearching(false);
      onNavigate('report');
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/30 items-center justify-center text-blue-400 mb-2 shadow-lg">
          <Search className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <Badge variant="accent">Prompt 17: Xavfsiz Qidiruv Tizimi</Badge>
          <h2 className="text-3xl font-extrabold text-white">Avtomobil Tarixini Qidirish</h2>
        </div>
        <p className="text-sm text-gray-400 max-w-lg mx-auto">
          VIN kod, shassi raqami yoki davlat raqamini kiriting. Shaxsiy ma'lumotlar oshkor etilmaydi.
        </p>
      </div>

      <Card variant="glass" className="p-6 sm:p-10 space-y-6">
        <form onSubmit={(e) => { e.preventDefault(); handleSearch(query); }} className="space-y-4">
          <div className="relative">
            <Input
              label="VIN kod, Shassi yoki Davlat Raqami"
              placeholder="Masalan: Z7T350LC0P1234567 yoki 40A777BA"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value.toUpperCase());
                if (validationError) setValidationError('');
              }}
              leftIcon={<Car className="w-5 h-5 text-gray-400" />}
              className="text-base py-4 font-mono uppercase tracking-wider"
            />
          </div>

          {validationError && (
            <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full py-4 text-base"
            isLoading={isSearching}
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            Tarixiy Hisobotni Izlash
          </Button>
        </form>

        {/* Suggestions Quick Select */}
        <div className="space-y-2 pt-2 border-t border-[#272f42]">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Namunaviy Qidiruvlar (Farg'ona Vodiysi):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {suggestions.map((sug) => (
              <button
                key={sug.label}
                type="button"
                onClick={() => {
                  setQuery(sug.label);
                  handleSearch(sug.label);
                }}
                className="p-3 rounded-xl bg-[#090a0f] border border-[#272f42] hover:border-blue-500/50 text-left transition cursor-pointer group"
              >
                <span className="font-mono text-xs font-bold text-blue-400 block group-hover:underline">{sug.label}</span>
                <span className="text-[11px] text-gray-400 block">{sug.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <History className="w-3.5 h-3.5 text-gray-500" />
              Oxirgi qidiruvlar:
            </span>
            {searchHistory.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  const raw = item.split(' ')[0];
                  setQuery(raw);
                  handleSearch(raw);
                }}
                className="px-2.5 py-1 rounded-lg bg-[#12151c] border border-[#272f42] text-gray-300 hover:text-white hover:border-gray-500 transition cursor-pointer font-mono"
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {/* Security & Feature Guarantees */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#272f42] text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Haqiqiy probeg nazorati</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Mulkdor shaxsi oshkor qilinmaydi</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Rate-limiting & Brute-force himoyasi</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
