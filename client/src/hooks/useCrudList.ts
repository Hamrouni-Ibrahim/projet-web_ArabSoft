import { useCallback, useEffect, useState } from 'react';
import { deleteItem, fetchList } from '../api/client';

export function useCrudList<T>(endpoint: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const rows = await fetchList<T>(endpoint);
      setData(rows);
    } catch (err: unknown) {
      const apiMsg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(apiMsg ?? 'Impossible de charger les données. Vérifiez que le serveur API et Oracle sont démarrés.');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => { reload(); }, [reload]);

  const remove = async (id: number | string, label = 'cet élément') => {
    if (!confirm(`Supprimer ${label} ?`)) return;
    try {
      await deleteItem(endpoint, id);
      await reload();
    } catch {
      setError('Erreur lors de la suppression.');
    }
  };

  return { data, loading, error, reload, remove };
}
