import { useState, useEffect } from 'react';

type Cliente = {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
};

interface DetailsClientProps {
  clientId: string;
}

export default function DetailsClientComponent({ clientId }: DetailsClientProps) {
  const [cliente, setAutos] = useState<Cliente>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!clientId) return;

    setIsLoading(true);

    const fetchCliente = async () => {
      try {
        const response = await fetch(`http://localhost:3000/clientes/${clientId}`);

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

    fetchCliente();
  }, [clientId]);

  return (
    <>
      {isLoading ? (
        <p>Cargando Datos del Cliente</p>
      ) : (
        <section>
          <div className="text-center mb-8">
            {cliente ? (
              <div>
                <p>
                  <strong>CI:</strong> {cliente.CI}
                </p>
                <p>
                  <strong>Nombre:</strong> {cliente.nombre}
                </p>
                <p>
                  <strong>Apellido:</strong> {cliente.apellido}
                </p>
                <p>
                  <strong>Telefono:</strong> {cliente.telefono}
                </p>
                <p>
                  <strong>Email:</strong> {cliente.email}
                </p>
              </div>
            ) : (
              <p>No se encontró el cliente.</p>
            )}
            <div />
          </div>
        </section>
      )}
    </>
  );
}
