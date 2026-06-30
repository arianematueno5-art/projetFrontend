// src/hooks/useInterventions.js
import { useState, useEffect, useCallback } from 'react';
import {
  getMyInterventions,
  updateInterventionStatus
} from '../api/technician.api';

export const useInterventions = () => {
  const [interventions, setInterventions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState('all');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMyInterventions();
      setInterventions(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const updated = await updateInterventionStatus(id, status);

      setInterventions(prev =>
        prev.map(i => (i.id === id ? updated : i))
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered =
    filter === 'all'
      ? interventions
      : interventions.filter(i => i.status === filter);

  const counts = {
    all: interventions.length,
    pending: interventions.filter(i => i.status === 'pending').length,
    in_progress: interventions.filter(i => i.status === 'in_progress').length,
    completed: interventions.filter(i => i.status === 'completed').length,
  };

  return {
    filtered,
    counts,
    loading,
    updatingId,
    filter,
    setFilter,
    changeStatus,
  };
};