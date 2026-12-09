import { useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Download, QrCode, X } from 'lucide-react';
import { QrPayload } from '../types';

interface QrShareModalProps {
  payload: QrPayload | null;
  onClose: () => void;
}

export default function QrShareModal({ payload, onClose }: QrShareModalProps) {
  const [copied, setCopied] = useState(false);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  if (!payload) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPng = () => {
    const canvas = canvasWrapRef.current?.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `bilisimpusula-qr-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
              <QrCode className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="qr-modal-title"
                className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                QR Kod ile Paylaş
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Telefon veya tablet kamerasıyla okutarak anında açın
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto inline-flex rounded-xl bg-white p-4 shadow-xs">
            <QRCodeSVG value={payload.url} size={192} level="M" includeMargin={false} />
          </div>
          <div ref={canvasWrapRef} className="hidden" aria-hidden="true">
            <QRCodeCanvas value={payload.url} size={512} level="M" includeMargin />
          </div>
          <p className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            {payload.title}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{payload.subtitle}</p>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950">
          <input
            type="text"
            readOnly
            value={payload.url}
            aria-label="Paylaşım bağlantısı"
            className="w-full bg-transparent font-mono text-xs text-slate-600 focus:outline-none dark:text-slate-300"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs ring-1 ring-slate-200 transition-colors hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
          </button>
        </div>

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Kapat
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
          >
            <Download className="h-4 w-4" />
            <span>QR Kodu İndir (PNG)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
