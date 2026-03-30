import { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteModal({ open, jobName, onConfirm, onCancel }) {
  const overlayRef = useRef(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onCancel(); };
    if (open) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={(e) => { if (e.target === overlayRef.current) onCancel(); }}
    >
      <div className="w-full max-w-sm rounded-lg border-2 border-gray-200 bg-white p-6 shadow-lg dark:border-[#262626] dark:bg-[#111113]">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-red-50 border border-red-200 dark:bg-red-500/10 dark:border-red-800">
              <AlertTriangle size={18} className="text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-black dark:text-white">Supprimer le pipeline</h3>
              <p className="mt-0.5 text-xs text-gray-500">Cette action est irréversible.</p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-white/5 dark:hover:text-gray-300"
          >
            <X size={14} />
          </button>
        </div>

        <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          Voulez-vous vraiment supprimer <span className="font-bold text-black dark:text-white">{jobName}</span> ?
        </p>

        <div className="flex gap-3">
          <button
            ref={cancelRef}
            onClick={onCancel}
            className="flex-1 cursor-pointer rounded-md border-2 border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-[#333] dark:text-gray-300 dark:hover:bg-white/5"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 cursor-pointer rounded-md bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-500"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
