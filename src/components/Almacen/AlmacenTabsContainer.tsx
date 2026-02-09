import { useEffect, useState } from 'react';
import { AlmacenTabsComponent } from './AlmacenTabs';

interface Taller {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
}

export function AlmacenTabsContainer() {
  const [talleres, setTalleres] = useState<{
    data: Taller[];
    loading: boolean;
    error: string | null;
  }>({
    data: [],
    loading: true,
    error: null,
  });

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
    return <p className="text-sm text-muted-foreground">Cargando talleres</p>;
  }

  if (talleres.error) {
    return <p className="text-sm text-red-500">{talleres.error}</p>;
  }

  return (
    <>
      {talleres.data.map(taller => (
        <AlmacenTabsComponent
          key={taller.id}
          tallerIdProp={taller.id}
          tallerNombreProp={taller.nombre}
        />
      ))}
    </>
  );
}
