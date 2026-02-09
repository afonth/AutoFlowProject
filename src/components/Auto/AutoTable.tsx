import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from '../ui/DataTable';
import { getAutoColumns } from './ColumnsTableAutos';
import type { Auto } from './ColumnsTableAutos';

export default function AutoTable() {
  const [data, setData] = useState<Auto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/autos')
      .then(res => res.json())
      .then(setData)
      .catch(() => setError('Error cargando autos'))
      .finally(() => setLoading(false));
  }, []);

  const columns = getAutoColumns({
    onView: id => navigate(`/autos/detail/${id}`),
    onEdit: id => navigate(`/autos/update/${id}`),
    onCreateOT: id => navigate(`/orden-trabajo/create?autoId=${id}`),
  });

  if (loading) return <p>Cargando autos...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
