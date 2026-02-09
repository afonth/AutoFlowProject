import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import CreateMecanicoForm from '@/components/Mecanico/CreateMecanico';

/* =========================
   TIPOS
========================= */

interface Mecanico {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  categoria: string;
  telefono: string;
  email: string;
  rol: string;
  taller: {
    id: string;
    nombre: string;
  };
}

/* =========================
   COMPONENTE
========================= */

export default function UpdateMecanicoPage() {
  const { id } = useParams<{ id: string }>();

  const [mecanico, setMecanico] = useState<{
    data: Mecanico;
    loading: boolean;
    error: string | null;
  }>({
    data: {} as Mecanico,
    loading: true,
    error: null,
  });

  /* =========================
     FETCH MECÁNICO
  ========================= */
  useEffect(() => {
    if (!id) return;

    const fetchMecanico = async () => {
      try {
        const res = await fetch(`http://localhost:3000/mecanicos/${id}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Mecanico = await res.json();

        setMecanico({
          data,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error(err);

        setMecanico({
          data: {} as Mecanico,
          loading: false,
          error: 'No se pudo cargar el mecánico',
        });
      }
    };

    fetchMecanico();
  }, [id]);

  /* =========================
     RENDER
  ========================= */
  if (mecanico.loading) {
    return <p className="text-center">Cargando mecánico...</p>;
  }

  if (mecanico.error) {
    return <p className="text-center text-red-500">{mecanico.error}</p>;
  }

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link" asChild>
        <Link to="/mecanicos">Regresar</Link>
      </Button>

      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Actualizar Mecánico
      </h1>

      <CreateMecanicoForm mecanico={mecanico.data} />
    </div>
  );
}
