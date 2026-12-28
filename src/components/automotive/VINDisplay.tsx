import React from 'react';
import { Shield, Copy, Check } from 'lucide-react';

interface VINDisplayProps {
  vin: string;
}

export const VINDisplay: React.FC<VINDisplayProps> = ({ vin }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(vin);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center justify-between bg-[#090a0f] border border-[#272f42] p-3 rounded-xl font-mono text-sm text-blue-400">
      <div className="flex items-center gap-2">
        <Shield className="w-4 h-4 text-emerald-400" />
        <span className="tracking-widest uppercase font-bold">{vin}</span>
      </div>
      <button
        onClick={handleCopy}
        className="p-1.5 rounded-lg bg-[#12151c] hover:bg-[#1a1f2c] text-gray-300 hover:text-white transition"
        title="VIN kodni nusxalash"
      >
        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
};
