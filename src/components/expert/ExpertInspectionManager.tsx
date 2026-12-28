import React, { useState } from 'react';
import { Award, Printer, Sparkles } from 'lucide-react';
import type { ExpertReport, InspectionCategory } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { vinService } from '../../services/vinService';
import { translate } from '../../translate';

interface ExpertInspectionManagerProps {
  vin?: string;
  onInspectionCertified?: (report: ExpertReport) => void;
}

const categories: { key: InspectionCategory['categoryKey']; name: string }[] = [
  { key: 'exterior', name: 'Tashqi ko‘rinish' },
  { key: 'body_structure', name: 'Kuzov konstruksiyasi' },
  { key: 'paint', name: 'Bo‘yoq' },
  { key: 'engine', name: 'Dvigatel' },
  { key: 'transmission', name: 'Transmissiya' },
  { key: 'suspension', name: 'Yurish qismi va tormozlar' },
  { key: 'electrical', name: 'Elektr jihozlari' },
  { key: 'airbag', name: 'Xavfsizlik yostiqchalari' },
  { key: 'diagnostic_scan', name: 'OBD diagnostika' }
];
type CheckStatus = InspectionCategory['status'];
interface CheckDraft { status: CheckStatus | ''; notes: string; microns: string }
interface Draft {
  vin: string; expert: string; station: string; license: string;
  status: 'COMPLETED' | 'DISPUTED'; conclusion: string; limitations: string; checks: CheckDraft[];
}
const storageKey = 'ahu.expertReports';
function readReports(): ExpertReport[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(data) ? data as ExpertReport[] : [];
  } catch { return []; }
}
function initialDraft(vin: string, report?: ExpertReport): Draft {
  return {
    vin, expert: report?.expertName ?? '', station: report?.stationName ?? '',
    license: report?.licenseNumber ?? '', status: report?.status === 'DISPUTED' ? 'DISPUTED' : 'COMPLETED',
    conclusion: report?.overallConclusion ?? '', limitations: report?.limitations ?? '',
    checks: categories.map(category => {
      const saved = report?.categories.find(c => c.categoryKey === category.key);
      return { status: saved?.status ?? '', notes: saved?.items[0]?.notes ?? '',
        microns: saved?.items[0]?.paintMicrons?.toString() ?? '' };
    })
  };
}

export const ExpertInspectionManager: React.FC<ExpertInspectionManagerProps> = props =>
  <InspectionForm key={props.vin ?? ''} {...props} />;

function InspectionForm({ vin = '', onInspectionCertified }: ExpertInspectionManagerProps) {
  const [savedReport, setSavedReport] = useState<ExpertReport | null>(
    () => readReports().find(report => report.vin === vin) ?? null
  );
  const [draft, setDraft] = useState<Draft>(() => initialDraft(vin, savedReport ?? undefined));
  const [showModal, setShowModal] = useState(false);
  const [reports, setReports] = useState<ExpertReport[]>(readReports);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function updateCheck(index: number, update: Partial<CheckDraft>) {
    setDraft(current => ({ ...current, checks: current.checks.map((check, i) => i === index ? { ...check, ...update } : check) }));
  }
  function save(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    setMessage('');
    const validation = vinService.validate(draft.vin);
    if (!validation.isValid) { setError(validation.errors.join(' ')); return; }
    if (!draft.expert.trim() || !draft.station.trim() || !draft.license.trim() || !draft.conclusion.trim()
      || draft.checks.some(check => !check.status)) {
      setError('Barcha majburiy maydonlarni to‘ldiring.'); return;
    }
    const checked: InspectionCategory[] = categories.map((category, index) => {
      const check = draft.checks[index];
      return {
        categoryKey: category.key, categoryName: category.name, status: check.status as CheckStatus,
        items: [{ name: category.name, status: check.status as CheckStatus, notes: check.notes.trim(),
          ...(category.key === 'paint' && check.microns !== '' ? { paintMicrons: Number(check.microns) } : {}) }]
      };
    });
    const report: ExpertReport = {
      id: 'EXP-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      vehicleId: 'vehicle_' + validation.normalizedVin,
      vin: validation.normalizedVin, expertName: draft.expert.trim(), stationName: draft.station.trim(),
      licenseNumber: draft.license.trim(), date: new Date().toISOString().slice(0, 10),
      version: '1', status: draft.status, categories: checked,
      overallConclusion: draft.conclusion.trim(), limitations: draft.limitations.trim(), hash: ''
    };
    try {
      const reports = readReports();
      localStorage.setItem(storageKey, JSON.stringify([report, ...reports]));
    } catch { setError('Xulosani saqlab bo‘lmadi.'); return; }
    setSavedReport(report);
    setReports(current => [report, ...current]);
    setMessage('Saqlandi');
    setShowModal(true);
    onInspectionCertified?.(report);
  }

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#272f42] pb-6">
        <div className="space-y-2">
          <Badge variant="accent"><Award className="w-4 h-4 inline mr-1" />Mustaqil Avtoekspert Ko'rigi</Badge>
          <h3 className="text-xl font-bold text-white">9-Yo'nalishli Professional Diagnostika</h3>
        </div>
        {savedReport && <Button variant="outline" onClick={() => setShowModal(true)}>Ekspert Xulosasi</Button>}
      </div>
      <form onSubmit={save} className="space-y-6">
        {reports.length > 0 && <label className="block text-sm text-gray-300">Saqlangan ko‘riklar
          <select defaultValue="" onChange={event => {
            const report = reports.find(item => item.id === event.target.value);
            if (!report) return;
            setSavedReport(report);
            setDraft(initialDraft(report.vin, report));
            setMessage('');
            setError('');
          }} className="mt-1 w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-white">
            <option value="">—</option>
            {reports.map(report => <option key={report.id} value={report.id}>{report.vin} · {report.date} · {report.id}</option>)}
          </select>
        </label>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="VIN Kod" value={draft.vin} required onChange={e => setDraft({ ...draft, vin: e.target.value.toUpperCase() })} />
          <Input label="Ekspert ismi" value={draft.expert} required onChange={e => setDraft({ ...draft, expert: e.target.value })} />
          <Input label="Ko'rik stansiyasi" value={draft.station} required onChange={e => setDraft({ ...draft, station: e.target.value })} />
          <Input label="Litsenziya raqami" value={draft.license} required onChange={e => setDraft({ ...draft, license: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((category, index) => (
            <div key={category.key} className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] space-y-3">
              <h4 className="text-sm font-bold text-white">{translate(category.name)}</h4>
              <label className="block text-xs text-gray-400">Holati
                <select required value={draft.checks[index].status} onChange={e => updateCheck(index, { status: e.target.value as CheckStatus })}
                  className="mt-1 w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-white">
                  <option value="">—</option>
                  <option value="Passed">O'tkazildi</option>
                  <option value="Attention">E'tibor kerak</option>
                  <option value="Defective">Nosoz</option>
                </select>
              </label>
              {category.key === 'paint' && <Input type="number" min="0" step="any" label="Bo‘yoq qalinligi (mkm)"
                value={draft.checks[index].microns} onChange={e => updateCheck(index, { microns: e.target.value })} />}
              <label className="block text-xs text-gray-400">Izoh
                <textarea value={draft.checks[index].notes} onChange={e => updateCheck(index, { notes: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-sm text-white" />
              </label>
            </div>
          ))}
        </div>
        <label className="block text-sm text-gray-300">Umumiy holat
          <select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value as Draft['status'] })}
            className="mt-1 w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-white">
            <option value="COMPLETED">Tugallangan</option><option value="DISPUTED">Bahsli</option>
          </select>
        </label>
        <label className="block text-sm text-gray-300">Xulosa matni
          <textarea required value={draft.conclusion} onChange={e => setDraft({ ...draft, conclusion: e.target.value })}
            className="mt-1 w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-white" />
        </label>
        <label className="block text-sm text-gray-300">Ko'rik cheklovlari
          <textarea value={draft.limitations} onChange={e => setDraft({ ...draft, limitations: e.target.value })}
            className="mt-1 w-full rounded-xl bg-[#12151c] border border-[#272f42] p-3 text-white" />
        </label>
        {error && <p role="alert" className="text-red-400">{error}</p>}
        {message && <p role="status" className="text-emerald-400">{message}</p>}
        <Button type="submit" variant="primary" leftIcon={<Sparkles className="w-4 h-4" />}>Ko'rik natijasini saqlash</Button>
      </form>
      {savedReport && <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Ekspert Xulosasi" maxWidth="lg">
        <div className="space-y-4 text-gray-300">
          <p className="text-white font-bold">{savedReport.vin} · {savedReport.date}</p>
          <p>{savedReport.expertName} · {savedReport.stationName}</p>
          <p>{savedReport.overallConclusion}</p>
          {savedReport.categories.map(category => <div key={category.categoryKey} className="rounded-xl bg-[#090a0f] p-3">
            <p className="font-bold text-white">{translate(category.categoryName)} · {category.status}</p>
            {category.items.map(item => <p key={item.name}>{item.notes} {item.paintMicrons != null && item.paintMicrons + ' mkm'}</p>)}
          </div>)}
          <p>{savedReport.limitations}</p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowModal(false)}>Yopish</Button>
            <Button variant="primary" leftIcon={<Printer className="w-4 h-4" />} onClick={() => window.print()}>Chop etish</Button>
          </div>
        </div>
      </Modal>}
    </Card>
  );
}
