import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import CreateClienteForm from '@/components/Cliente/CreateCliente';

interface Cliente {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  tallerId: string;
}

export default function UpdateClientePage() {
  const { id } = useParams<{ id: string }>();

  const [cliente, setCliente] = useState<{
    data: Cliente;
    loading: boolean;
    error: string | null;
  }>({
    data: {} as Cliente,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchCliente = async () => {
      try {
        const res = await fetch(`http://localhost:3000/clientes/${id}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Cliente = await res.json();

        setCliente({
          data,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error(err);

        setCliente({
          data: {} as Cliente,
          loading: false,
          error: 'No se pudo cargar el cliente',
        });
      }
    };

    fetchCliente();
  }, []);

  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link">
        <Link to="/clientes">Regresar</Link>
      </Button>
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Actualizar Cliente
      </h1>

      <CreateClienteForm cliente={cliente.data} />
    </div>
  );
}
