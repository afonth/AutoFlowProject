import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import CreateAutoForm from '@/components/Auto/CreateAuto';

type Cliente = {
  id: string;
  nombre: string;
  apellido: string;
};

interface Auto {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  matricula: string;
  cliente: Cliente;
}

export default function UpdateAutoPage() {
  const { id } = useParams<{ id: string }>();

  const [auto, setAuto] = useState<{
    data: Auto;
    loading: boolean;
    error: string | null;
  }>({
    data: {} as Auto,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchAuto = async () => {
      try {
        const res = await fetch(`http://localhost:3000/autos/${id}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Auto = await res.json();

        setAuto({
          data,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error(err);

        setAuto({
          data: {} as Auto,
          loading: false,
          error: 'No se pudo cargar el auto',
        });
      }
    };

    fetchAuto();
  }, []);

  console.log(auto);

  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link">
        <Link to="/autos">Regresar</Link>
      </Button>
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Actualizar Auto
      </h1>

      <CreateAutoForm auto={auto.data} />
    </div>
  );
}
