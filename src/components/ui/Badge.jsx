// src/components/ui/Badge.js

const variants = {
  blue: 'bg-blue-50 text-blue-700',
  amber: 'bg-amber-50 text-amber-700',
  green: 'bg-green-50 text-green-700',
  red: 'bg-red-50 text-red-700',
  gray: 'bg-gray-100 text-gray-600',
};

const Badge = ({ label, variant = 'gray' }) => {
  return (
    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${variants[variant] || variants.gray}`}>
      {label}
    </span>
  );
};

export const statusVariant = (status) =>
  ({
    pending: 'amber',
    in_progress: 'blue',
    completed: 'green',
    cancelled: 'red',
  }[status] ?? 'gray');

export const statusLabel = (status) =>
  ({
    pending: 'En attente',
    in_progress: 'En cours',
    completed: 'Terminé',
    cancelled: 'Annulé',
  }[status] ?? status);

export const priorityVariant = (p) =>
  ({
    high: 'red',
    medium: 'amber',
    low: 'gray',
  }[p] ?? 'gray');

export const priorityLabel = (p) =>
  ({
    high: 'Haute',
    medium: 'Moyenne',
    low: 'Basse',
  }[p] ?? p);

export default Badge;