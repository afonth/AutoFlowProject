import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from '../ui/DataTable';
import { getMecanicoColumns } from '@/components/Mecanico/ColumnTableMecanico';
import type { Mecanico } from '@/components/Mecanico/ColumnTableMecanico';

export default function MecanicoTable() {
  const [data, setData] = useState<Mecanico[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/mecanicos')
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setData)
      .catch(() => setError('Error cargando mecánicos'))
      .finally(() => setLoading(false));
  }, []);

  const columns = getMecanicoColumns({
    onView: id => navigate(`/mecanicos/detail/${id}`),
    onEdit: id => navigate(`/mecanicos/update/${id}`),
    onCreateOT: id => navigate(`/autos/create?mecanicoId=${id}`),
  });

  if (loading) return <p>Cargando mecánicos...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
