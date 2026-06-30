// src/pages/admin/InterventionsPage.jsx
import { useEffect, useState } from 'react';
import { Plus, Trash2, Loader2, ClipboardList, UserPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  getAllInterventions,
  createIntervention,
  deleteIntervention,
  assignIntervention,
  getTechnicians
} from '../../api/admin.api';

import Modal from '../../components/ui/Modal';
import Badge, {
  statusVariant,
  statusLabel,
  priorityVariant,
  priorityLabel
} from '../../components/ui/Badge';

const schema = z.object({
  title: z.string().min(2, 'Titre requis'),
  description: z.string().min(5, 'Description requise'),
  priority: z.enum(['low', 'medium', 'high']),
  scheduledAt: z.string().optional(),
});

const InterventionsPage = () => {
  const [interventions, setInterventions] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [assignTarget, setAssignTarget] = useState(null);
  const [selectedTechId, setSelectedTechId] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { priority: 'medium' },
  });

  const load = async () => {
    setLoading(true);
    const [iData, tData] = await Promise.all([
      getAllInterventions(),
      getTechnicians()
    ]);
    setInterventions(iData);
    setTechnicians(tData);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await createIntervention(data);
      reset();
      setShowCreateModal(false);
      load();
    } finally {
      setSaving(false);
    }
  };

  const handleAssign = async () => {
    if (!assignTarget || !selectedTechId) return;
    setSaving(true);
    try {
      await assignIntervention(assignTarget.id, Number(selectedTechId));
      setAssignTarget(null);
      setSelectedTechId('');
      load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette intervention ?')) return;
    setDeletingId(id);
    try {
      await deleteIntervention(id);
      setInterventions(prev => prev.filter(i => i.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-medium text-gray-900">Interventions</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {interventions.length} intervention(s)
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-3 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle intervention
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
        </div>
      ) : interventions.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <ClipboardList className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm">Aucune intervention pour l'instant</p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500">
                {['Titre', 'Statut', 'Priorité', 'Technicien', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {interventions.map(i => (
                <tr
                  key={i.id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-5 py-3">
                    <p className="font-medium text-gray-900">{i.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 truncate max-w-xs">
                      {i.description}
                    </p>
                  </td>

                  <td className="px-5 py-3">
                    <Badge
                      label={statusLabel(i.status)}
                      variant={statusVariant(i.status)}
                    />
                  </td>

                  <td className="px-5 py-3">
                    <Badge
                      label={priorityLabel(i.priority)}
                      variant={priorityVariant(i.priority)}
                    />
                  </td>

                  <td className="px-5 py-3 text-gray-500">
                    {i.technician?.name ?? (
                      <span className="italic text-gray-400">
                        Non assigné
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setAssignTarget(i);
                          setSelectedTechId(String(i.technicianId ?? ''));
                        }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Assigner
                      </button>

                      <button
                        onClick={() => handleDelete(i.id)}
                        disabled={deletingId === i.id}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        {deletingId === i.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal création */}
      {showCreateModal && (
        <Modal
          title="Nouvelle intervention"
          onClose={() => {
            setShowCreateModal(false);
            reset();
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1.5">
                Titre <span className="text-red-500">*</span>
              </label>

              <input
                {...register('title')}
                placeholder="Ex: Maintenance réseau"
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />

              {errors.title && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1.5">
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                {...register('description')}
                rows={3}
                placeholder="Décrivez l'intervention..."
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none"
              />

              {errors.description && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1.5">
                Priorité
              </label>

              <select
                {...register('priority')}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">Basse</option>
                <option value="medium">Moyenne</option>
                <option value="high">Haute</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1.5">
                Date planifiée
              </label>

              <input
                type="datetime-local"
                {...register('scheduledAt')}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowCreateModal(false);
                  reset();
                }}
                className="flex-1 py-2.5 border border-gray-200 text-sm rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-2.5 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {saving ? 'Création...' : 'Créer'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Modal assignation */}
      {assignTarget && (
        <Modal
          title={`Assigner : ${assignTarget.title}`}
          onClose={() => setAssignTarget(null)}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1.5">
                Choisir un technicien
              </label>

              <select
                value={selectedTechId}
                onChange={e => setSelectedTechId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">— Sélectionner —</option>

                {technicians.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.name} {t.speciality ? `(${t.speciality})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setAssignTarget(null)}
                className="flex-1 py-2.5 border border-gray-200 text-sm rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>

              <button
                onClick={handleAssign}
                disabled={!selectedTechId || saving}
                className="flex-1 py-2.5 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {saving ? 'Assignation...' : 'Confirmer'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default InterventionsPage;