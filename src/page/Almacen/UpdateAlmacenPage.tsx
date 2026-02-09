import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import CreateAlmacenForm from '@/components/Almacen/CreateAlmacen';

interface Taller {
  id: string;
  nombre: string;
}

interface Almacen {
  id: string;
  nombre: string;
  ubicacion: string;
  taller: Taller;
}

export default function UpdateAlmacenPage() {
  const { id } = useParams<{ id: string }>();

  const [almacen, setAlmacen] = useState<{
    data: Almacen;
    loading: boolean;
    error: string | null;
  }>({
    data: {} as Almacen,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchAlmacen = async () => {
      try {
        const res = await fetch(`http://localhost:3000/almacenes/${id}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Almacen = await res.json();

        setAlmacen({
          data,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error(err);

        setAlmacen({
          data: {} as Almacen,
          loading: false,
          error: 'No se pudo cargar el almacén',
        });
      }
    };

    fetchAlmacen();
  }, [id]);

  if (almacen.loading) {
    return <p className="text-sm text-muted-foreground">Cargando almacén...</p>;
  }

  if (almacen.error) {
    return <p className="text-sm text-red-500">{almacen.error}</p>;
  }

  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link" className="mb-2">
        <Link to="/almacenes">Regresar</Link>
      </Button>

      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Actualizar Almacén
      </h1>

      <CreateAlmacenForm almacen={almacen.data} />
    </div>
  );
}
