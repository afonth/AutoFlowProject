import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from '../ui/DataTable';
import { getClienteColumns } from './ColumnsTableCliente';
import type { Cliente } from './ColumnsTableCliente';

export default function ClienteTable() {
  const [data, setData] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/clientes')
      .then(res => res.json())
      .then(setData)
      .catch(() => setError('Error cargando clientes'))
      .finally(() => setLoading(false));
  }, []);

  const columns = getClienteColumns({
    onView: id => navigate(`/clientes/detail/${id}`),
    onEdit: id => navigate(`/clientes/update/${id}`),
    onCreateAuto: id => navigate(`/autos/create?clienteId=${id}`),
  });

  if (loading) return <p>Cargando clientes...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
