import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CardAutoClientComponent from '@/components/Cliente/CardAutoClient';

type Auto = {
  id: string;
  marca: string;
  matricula: string;
  modelo: string;
  anio: number;
};

interface GalleryCardAutoClientProps {
  clientId: string;
}

export default function GalleryCardAutoClientComponent({ clientId }: GalleryCardAutoClientProps) {
  const [autos, setAutos] = useState<Auto[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!clientId) return;

    setIsLoading(true);

    const fetchAutos = async () => {
      try {
        const response = await fetch(`http://localhost:3000/clientes/${clientId}/autos`);

        if (!response.ok) {
          throw new Error('Error al obtener los autos');
        }

        const data = await response.json();
        setAutos(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAutos();
  }, [clientId]);

  const handleEditAuto = (id: string) => {
    navigate(`/autos/update/${id}`);
  };

  const handleDeleteAuto = (id: string) => {
    console.log('Eliminar auto', id);
  };

  return (
    <>
      {isLoading ? (
        <p>Cargando autos</p>
      ) : (
        <section>
          <h2 className="text-xl font-semibold mb-4">Autos asociados</h2>
          {autos.length === 0 ? (
            <p className="text-muted-foreground">Este cliente no tiene autos asociados.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-3">
                {autos.map(auto => (
                  <CardAutoClientComponent
                    key={auto.id}
                    marca={auto.marca}
                    modelo={auto.modelo}
                    anio={auto.anio}
                    matricula={auto.matricula}
                    onEdit={() => handleEditAuto(auto.id)}
                    onDelete={() => handleDeleteAuto(auto.id)}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}
