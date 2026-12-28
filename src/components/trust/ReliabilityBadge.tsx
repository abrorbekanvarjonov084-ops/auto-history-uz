import React, { useState } from 'react';
import { DataReliabilityLabel } from '../../types';
import { ShieldCheck, Award, CheckCircle2, User, AlertCircle, HelpCircle, MinusCircle, Info } from 'lucide-react';
import { Modal } from '../ui/Modal';

interface ReliabilityBadgeProps {
  label: DataReliabilityLabel;
  showExplanationOnClick?: boolean;
}

export const ReliabilityBadge: React.FC<ReliabilityBadgeProps> = ({ 
  label, 
  showExplanationOnClick = true 
}) => {
  const [showModal, setShowModal] = useState(false);

  const configs: Record<DataReliabilityLabel, { text: string; bg: string; textCol: string; border: string; icon: any; desc: string }> = {
    OFFICIAL: {
      text: "Rasmiy Manba",
      bg: "bg-emerald-500/10",
      textCol: "text-emerald-400",
      border: "border-emerald-500/30",
      icon: CheckCircle2,
      desc: "Davlat ro'yxatidan o'tkazish yoki rasmiy taqiq/cheklovlar bo'yicha tasdiqlangan hujjatli ma'lumot."
    },
    VERIFIED: {
      text: "Tasdiqlangan",
      bg: "bg-blue-500/10",
      textCol: "text-blue-400",
      border: "border-blue-500/30",
      icon: ShieldCheck,
      desc: "Hamkorlikdagi sertifikatlangan ustaxona tomonidan ish buyurtmasi va hisob-faktura bilan tasdiqlangan."
    },
    EXPERT_VERIFIED: {
      text: "Ekspert Ko'rigi",
      bg: "bg-indigo-500/10",
      textCol: "text-indigo-400",
      border: "border-indigo-500/30",
      icon: Award,
      desc: "Mustaqil akkreditatsiyadan o'tgan avtoekspert tomonidan joyida mikrometr va diagnostika yordamida tekshirilgan."
    },
    USER_REPORTED: {
      text: "Egasi tomonidan",
      bg: "bg-gray-800/80",
      textCol: "text-gray-300",
      border: "border-gray-700",
      icon: User,
      desc: "Avtomobil egasi tomonidan kiritilgan. Hujjatli dalillar bilan qo'shimcha tasdiqlanmagan."
    },
    UNVERIFIED: {
      text: "Tasdiqlanmagan",
      bg: "bg-amber-500/10",
      textCol: "text-amber-400",
      border: "border-amber-500/30",
      icon: AlertCircle,
      desc: "Tizimga kiritilgan, biroq rasmiy dalil yoki servis cheki biriktirilmagan yozuv."
    },
    DISPUTED: {
      text: "Nizoli / E'tirozli",
      bg: "bg-purple-500/10",
      textCol: "text-purple-400",
      border: "border-purple-500/30",
      icon: HelpCircle,
      desc: "Yozuv yuzasidan e'tiroz yoki nizo arizasi bildirilgan. Moderator ko'rib chiqishi jarayonida."
    },
    UNAVAILABLE: {
      text: "Mavjud Emas",
      bg: "bg-red-500/10",
      textCol: "text-red-400",
      border: "border-red-500/30",
      icon: MinusCircle,
      desc: "Ushbu parametr bo'yicha bog'langan bazalarda hech qanday ma'lumot topilmadi."
    }
  };

  const current = configs[label] || configs.UNVERIFIED;
  const Icon = current.icon;

  return (
    <>
      <span
        onClick={() => showExplanationOnClick && setShowModal(true)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition hover:opacity-80 ${current.bg} ${current.textCol} ${current.border}`}
        title="Batafsil ma'lumot olish uchun bosing"
      >
        <Icon className="w-3.5 h-3.5 shrink-0" />
        <span>{current.text}</span>
      </span>

      {showExplanationOnClick && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={`Ishonchlilik Darajasi: ${current.text}`}
          maxWidth="sm"
        >
          <div className="space-y-4 text-sm text-gray-300">
            <div className={`p-4 rounded-xl border ${current.bg} ${current.border} space-y-2`}>
              <div className="flex items-center gap-2 font-bold text-white">
                <Icon className={`w-5 h-5 ${current.textCol}`} />
                <span>{current.text}</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-300">{current.desc}</p>
            </div>
            <p className="text-[11px] text-gray-500">
              AUTO HISTORY UZ tizimidagi har bir ma'lumot manbasi va tasdiqlanish darajasi bo'yicha qat'iy ajratiladi.
            </p>
          </div>
        </Modal>
      )}
    </>
  );
};
