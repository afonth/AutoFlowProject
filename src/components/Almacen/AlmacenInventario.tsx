import { useEffect, useState } from 'react';

interface StockPieza {
  id: string;
  nombre: string;
  cantidad: number;
  minimo: number;
}

type AlmacenInventarioProps = {
  almacenId: string;
};

export default function AlmacenInventario({ almacenId }: AlmacenInventarioProps) {
  const [state, setState] = useState<{
    data: StockPieza[];
    loading: boolean;
    error: string | null;
  }>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchInventario = async () => {
      try {
        setState(prev => ({ ...prev, loading: true }));

        const res = await fetch(`http://localhost:3000/stock-piezas?almacenId=${almacenId}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: StockPieza[] = await res.json();

        setState({
          data,
          loading: false,
          error: null,
        });
      } catch (error) {
        console.error(error);

        setState({
          data: [],
          loading: false,
          error: 'No se pudo cargar el inventario',
        });
      }
    };

    fetchInventario();
  }, [almacenId]);

  if (state.loading) {
    return <p className="text-sm text-muted-foreground">Cargando inventario...</p>;
  }

  if (state.error) {
    return <p className="text-sm text-red-500">{state.error}</p>;
  }

  if (state.data.length === 0) {
    return <p className="text-sm text-muted-foreground">No hay piezas en este almacén</p>;
  }

  return (
    <div className="space-y-2">
      {state.data.map(pieza => (
        <div
          key={pieza.id}
          className="flex items-center justify-between rounded-lg border p-3 text-sm"
        >
          <div>
            <p className="font-medium">{pieza.nombre}</p>
            <p className="text-muted-foreground">Mínimo: {pieza.minimo}</p>
          </div>

          <div
            className={`font-semibold ${
              pieza.cantidad <= pieza.minimo ? 'text-red-500' : 'text-green-600'
            }`}
          >
            {pieza.cantidad}
          </div>
        </div>
      ))}
    </div>
  );
}
