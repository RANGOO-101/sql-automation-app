import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const INPUT =
  'w-full rounded-md border-2 border-gray-300 bg-white px-3 py-2.5 text-sm text-black placeholder:text-gray-400 outline-none transition-colors focus:border-[#2e7d32] focus:ring-1 focus:ring-[#2e7d32]/20 dark:border-[#333] dark:bg-[#111113] dark:text-white dark:placeholder:text-gray-600 dark:focus:border-[#2e7d32]';

const LABEL = 'text-xs font-bold text-black uppercase tracking-wide dark:text-white';

const initialForm = {
  name: '',
  recipient_email: '',
  sql_query: '',
  schedule: '0 8 * * *',
  db_config: { host: '127.0.0.1', user: 'postgres', password: '', database: '', port: 5432 },
};

export default function ConfigPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const setDb = (field, value) =>
    setForm(prev => ({ ...prev, db_config: { ...prev.db_config, [field]: value } }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/jobs/add', form);
      toast.success('Pipeline créé avec succès');
      setForm(initialForm);
    } catch {
      toast.error("Erreur lors de la création");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-xl font-bold text-black dark:text-white">Configuration du pipeline</h1>
        <p className="mt-1 text-sm text-gray-500">Configurez un nouveau pipeline de reporting automatisé.</p>
      </div>

      <div className="rounded-lg border-2 border-gray-200 bg-white p-8 dark:border-[#262626] dark:bg-[#111113]">
        <form id="pipeline-form" onSubmit={handleSubmit}>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className={LABEL}>Nom du job</label>
              <input
                id="input-name"
                type="text"
                value={form.name}
                placeholder="Rapport Journalier"
                className={INPUT}
                onChange={e => set('name', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className={LABEL}>Destinataire</label>
              <input
                id="input-email"
                type="email"
                value={form.recipient_email}
                placeholder="manager@entreprise.com"
                className={INPUT}
                onChange={e => set('recipient_email', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className={LABEL}>Requête SQL</label>
              <textarea
                id="input-sql"
                value={form.sql_query}
                placeholder="SELECT * FROM users WHERE active = true"
                className={`${INPUT} min-h-[130px] resize-y font-mono`}
                onChange={e => set('sql_query', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className={LABEL}>Cron Schedule</label>
              <input
                id="input-schedule"
                type="text"
                value={form.schedule}
                placeholder="0 8 * * *"
                className={`${INPUT} font-mono`}
                onChange={e => set('schedule', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className={LABEL}>Base de données</label>
              <input
                id="input-database"
                type="text"
                value={form.db_config.database}
                placeholder="production_db"
                className={INPUT}
                onChange={e => setDb('database', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className={LABEL}>Mot de passe</label>
              <input
                id="input-password"
                type="password"
                value={form.db_config.password}
                placeholder="Entrez le mot de passe"
                className={INPUT}
                onChange={e => setDb('password', e.target.value)}
                required
              />
            </div>
          </div>

          <button
            id="btn-deploy"
            type="submit"
            disabled={submitting}
            className="mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#2e7d32] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#256b29] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
            {submitting ? 'Création en cours...' : 'Créer le pipeline'}
          </button>
        </form>
      </div>
    </div>
  );
}
