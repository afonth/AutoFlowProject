import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CardDescriptionTaller from './CardDescriptionTaller';
interface Taller {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
}

export default function GalleryTallerComponent() {
  const [talleres, setTalleres] = useState<{
    data: Taller[];
    loading: boolean;
    error: string | null;
  }>({
    data: [],
    loading: true,
    error: null,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTalleres = async () => {
      try {
        const res = await fetch('http://localhost:3000/talleres');

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Taller[] = await res.json();

        setTalleres({
          data,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error(err);

        setTalleres({
          data: [],
          loading: false,
          error: 'No se pudieron cargar los talleres',
        });
      }
    };

    fetchTalleres();
  }, []);

  if (talleres.loading) {
    return <p>Cargando talleres...</p>;
  }

  if (talleres.error) {
    return <p className="text-red-500">{talleres.error}</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
      {talleres.data.map(taller => (
        <CardDescriptionTaller
          key={taller.id}
          id={taller.id}
          nombre={taller.nombre}
          direccion={taller.direccion}
          email={taller.email}
          telefono={taller.telefono}
          onClick={() => navigate(`/taller/detail/id=${taller.id}`)}
        />
      ))}
    </div>
  );
}
