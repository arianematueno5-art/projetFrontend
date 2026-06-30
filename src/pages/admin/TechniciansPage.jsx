// src/pages/admin/TechniciansPage.jsx
import { useEffect, useState } from 'react';
import { Plus, Trash2, Loader2, UserCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  getTechnicians,
  createTechnician,
  deleteTechnician
} from '../../api/admin.api';
import Modal from '../../components/ui/Modal';

const schema = z.object({
  name: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().optional(),
  speciality: z.string().optional(),
});

const TechniciansPage = () => {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema),
  });

  const load = async () => {
    setLoading(true);
    const data = await getTechnicians();
    setTechnicians(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await createTechnician(data);
      reset();
      setShowModal(false);
      load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce technicien ?')) return;
    setDeletingId(id);
    try {
      await deleteTechnician(id);
      setTechnicians(prev => prev.filter(t => t.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-medium text-gray-900">Techniciens</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {technicians.length} technicien(s) enregistré(s)
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-3 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau technicien
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
        </div>
      ) : technicians.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm">Aucun technicien pour l'instant</p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500">
                <th className="text-left px-5 py-3 font-medium">Nom</th>
                <th className="text-left px-5 py-3 font-medium">Email</th>
                <th className="text-left px-5 py-3 font-medium">Téléphone</th>
                <th className="text-left px-5 py-3 font-medium">Spécialité</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>

            <tbody>
              {technicians.map(t => (
                <tr
                  key={t.id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-5 py-3 font-medium text-gray-900">
                    {t.name}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {t.email}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {t.phone ?? '—'}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {t.speciality ?? '—'}
                  </td>

                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => handleDelete(t.id)}
                      disabled={deletingId === t.id}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                    >
                      {deletingId === t.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal création */}
      {showModal && (
        <Modal
          title="Nouveau technicien"
          onClose={() => {
            setShowModal(false);
            reset();
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {[
              {
                name: 'name',
                label: 'Nom complet',
                placeholder: 'Ali Moussa',
                required: true
              },
              {
                name: 'email',
                label: 'Email',
                placeholder: 'ali@exemple.com',
                required: true
              },
              {
                name: 'phone',
                label: 'Téléphone',
                placeholder: '+237 6XX XXX XXX'
              },
              {
                name: 'speciality',
                label: 'Spécialité',
                placeholder: 'Plomberie, électricité...'
              },
            ].map(({ name, label, placeholder, required }) => (
              <div key={name}>
                <label className="block text-sm text-gray-600 mb-1.5">
                  {label} {required && <span className="text-red-500">*</span>}
                </label>

                <input
                  {...register(name)}
                  placeholder={placeholder}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />

                {errors[name] && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors[name]?.message}
                  </p>
                )}
              </div>
            ))}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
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
                {saving && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
                {saving ? 'Création...' : 'Créer'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default TechniciansPage;