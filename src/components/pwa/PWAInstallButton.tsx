import React, { useEffect, useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallButton: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }

    if (!deferredPrompt) {
      setShowIOSModal(true);
      return;
    }

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  if (isInstalled) return null;

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        leftIcon={<Download className="w-4 h-4 text-blue-400" />}
        onClick={handleInstallClick}
        className="border-blue-500/30 hover:border-blue-500/60 bg-blue-500/5 text-blue-300"
      >
        Ilovani O'rnatish
      </Button>

      <Modal
        isOpen={showIOSModal}
        onClose={() => setShowIOSModal(false)}
        title="Ilovani Ekranga O'rnatish"
        maxWidth="sm"
      >
        <div className="space-y-4 text-gray-300 text-sm">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#1a1f2c] border border-[#272f42]">
            <Smartphone className="w-8 h-8 text-blue-400 shrink-0" />
            <div>
              <p className="font-semibold text-white">Mobil va Desktop uchun PWA</p>
              <p className="text-xs text-gray-400">Tezkor kirish va qulay ishlash uchun telefoningizga o'rnating.</p>
            </div>
          </div>
          {isIOS ? (
            <ol className="list-decimal list-inside space-y-2 text-gray-300 bg-[#090a0f] p-4 rounded-xl border border-[#272f42]">
              <li>Safari brauzerida <strong>"Ulashish" (Share)</strong> tugmasini bosing.</li>
              <li>Pastga qarab <strong>"Bosh ekranga qo'shish" (Add to Home Screen)</strong>ni tanlang.</li>
              <li><strong>"Qo'shish"</strong> tugmasini bosib yakunlang.</li>
            </ol>
          ) : (
            <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42] space-y-2">
              <p>Brauzeringiz menyusidan (yuqori o'ng burchakdagi uch nuqta) yoki manzil satridan <strong>"Install Auto History Uz"</strong> tugmasini tanlang.</p>
            </div>
          )}
          <Button variant="primary" className="w-full mt-2" onClick={() => setShowIOSModal(false)}>
            Tushunarli
          </Button>
        </div>
      </Modal>
    </>
  );
};
