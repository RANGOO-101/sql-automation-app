import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import DeleteModal from '../components/DeleteModal';
import { Play, Trash2, Loader2, Inbox } from 'lucide-react';

export default function PipelinesPage() {
  const [jobs, setJobs] = useState([]);
  const [executingId, setExecutingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchJobs = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/jobs/all');
      setJobs(res.data.data);
    } catch {
      toast.error('Impossible de charger les pipelines');
    }
  }, []);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleExecute = async (id) => {
    setExecutingId(id);
    const tid = toast.loading('Exécution en cours...');
    try {
      await axios.get(`http://localhost:5000/api/jobs/execute/${id}`);
      toast.success('Rapport envoyé', { id: tid });
    } catch {
      toast.error("Échec de l'exécution", { id: tid });
    } finally {
      setExecutingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await axios.delete(`http://localhost:5000/api/jobs/delete/${deleteTarget.id}`);
      toast.success('Pipeline supprimé');
      fetchJobs();
    } catch {
      toast.error('Erreur lors de la suppression');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div>
      <DeleteModal
        open={!!deleteTarget}
        jobName={deleteTarget?.name}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-black dark:text-white">Pipelines actifs</h1>
          <p className="mt-1 text-sm text-gray-500">Gérez et exécutez vos pipelines de reporting.</p>
        </div>
        <span className="rounded-md border-2 border-gray-200 px-3 py-1 text-xs font-bold tabular-nums text-gray-600 dark:border-[#333] dark:text-gray-400">
          {jobs.length} actif{jobs.length !== 1 ? 's' : ''}
        </span>
      </div>

      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-20 dark:border-[#333]">
          <Inbox size={36} className="mb-3 text-gray-300 dark:text-gray-700" />
          <p className="text-sm font-semibold text-gray-400 dark:text-gray-600">Aucun pipeline configuré</p>
          <p className="mt-1 text-xs text-gray-400 dark:text-gray-700">Créez-en un depuis l'onglet Configuration.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border-2 border-gray-200 dark:border-[#262626]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200 bg-gray-50 dark:border-[#262626] dark:bg-[#111113]">
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-black dark:text-white">Nom</th>
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-black dark:text-white">Destinataire</th>
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-black dark:text-white">Schedule</th>
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-black dark:text-white">Requête</th>
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-black dark:text-white text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, i) => (
                <tr
                  key={job.id}
                  className={`transition-colors hover:bg-gray-50 dark:hover:bg-[#111113] ${
                    i < jobs.length - 1 ? 'border-b border-gray-200 dark:border-[#262626]' : ''
                  }`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-2 rounded-full bg-[#2e7d32]" />
                      <span className="font-bold text-black dark:text-white">{job.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-400">{job.recipient_email}</td>
                  <td className="px-5 py-4">
                    <code className="rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-mono text-gray-700 dark:border-[#333] dark:bg-[#1a1a1e] dark:text-gray-400">
                      {job.schedule}
                    </code>
                  </td>
                  <td className="max-w-[220px] px-5 py-4">
                    <code className="block truncate text-xs font-mono text-gray-500">
                      {job.sql_query}
                    </code>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        id={`btn-run-${job.id}`}
                        onClick={() => handleExecute(job.id)}
                        disabled={executingId === job.id}
                        className="flex cursor-pointer items-center gap-1.5 rounded-md bg-[#2e7d32] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#256b29] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {executingId === job.id ? <Loader2 size={13} className="animate-spin" /> : <Play size={13} />}
                        {executingId === job.id ? 'En cours...' : 'Exécuter'}
                      </button>
                      <button
                        id={`btn-del-${job.id}`}
                        onClick={() => setDeleteTarget(job)}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border-2 border-gray-200 text-gray-400 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-[#333] dark:hover:border-red-800 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
