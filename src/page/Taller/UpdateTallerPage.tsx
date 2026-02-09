import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import CreateTallerForm from '@/components/Taller/CreateTaller';

interface Taller {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
}

export default function UpdateTallerPage() {
  const { id } = useParams<{ id: string }>();

  const [taller, setTaller] = useState<{
    data: Taller;
    loading: boolean;
    error: string | null;
  }>({
    data: {} as Taller,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchTaller = async () => {
      try {
        const res = await fetch(`http://localhost:3000/talleres/${id}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Taller = await res.json();

        setTaller({
          data,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error(err);

        setTaller({
          data: {} as Taller,
          loading: false,
          error: 'No se pudo cargar el taller',
        });
      }
    };

    fetchTaller();
  }, []);

  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link">
        <Link to="/taller">Regresar</Link>
      </Button>
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Actualizar Taller
      </h1>

      <CreateTallerForm taller={taller.data} />
    </div>
  );
}
