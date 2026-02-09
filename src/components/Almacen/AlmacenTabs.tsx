import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CrudButton from '../GCrudComponent';
import AlmacenInventario from './AlmacenInventario';

interface Almacen {
  id: string;
  nombre: string;
  ubicacion: string;
  tallerId: string;
}

type AlmacenTabsProps = {
  tallerIdProp?: string;
  tallerNombreProp?: string;
};

export function AlmacenTabsComponent({ tallerIdProp, tallerNombreProp }: AlmacenTabsProps) {
  const [almacenes, setAlmacenes] = useState<{
    data: Almacen[];
    loading: boolean;
    error: string | null;
  }>({
    data: [],
    loading: true,
    error: null,
  });

  const [activeTab, setActiveTab] = useState<string | null>(null);

  /* =========================
     FETCH ALMACENES
  ========================= */

  useEffect(() => {
    const fetchAlmacenes = async () => {
      try {
        setAlmacenes(prev => ({ ...prev, loading: true }));

        const url = tallerIdProp
          ? `http://localhost:3000/almacenes?tallerId=${tallerIdProp}`
          : 'http://localhost:3000/almacenes';

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data: Almacen[] = await res.json();

        setAlmacenes({
          data,
          loading: false,
          error: null,
        });
      } catch (error) {
        console.error(error);

        setAlmacenes({
          data: [],
          loading: false,
          error: 'No se pudieron cargar los almacenes',
        });
      }
    };

    fetchAlmacenes();
  }, [tallerIdProp]);

  /* =========================
     SET TAB ACTIVO (PRIMERO)
  ========================= */

  useEffect(() => {
    if (almacenes.data.length > 0) {
      setActiveTab(almacenes.data[0].id);
    }
  }, [almacenes.data]);

  /* =========================
     ESTADOS
  ========================= */

  if (almacenes.loading) {
    return <p className="text-sm text-muted-foreground">Cargando almacenes...</p>;
  }

  if (almacenes.error) {
    return <p className="text-sm text-red-500">{almacenes.error}</p>;
  }

  if (almacenes.data.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No hay almacenes asociados a este taller</p>
    );
  }

  if (!activeTab) {
    return null; // o skeleton / loading
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Almacenes del taller {tallerNombreProp}</h2>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4 flex flex-wrap">
          {almacenes.data.map(almacen => (
            <TabsTrigger key={almacen.id} value={almacen.id}>
              {almacen.nombre}
            </TabsTrigger>
          ))}
        </TabsList>

        {almacenes.data.map(almacen => (
          <TabsContent key={almacen.id} value={almacen.id}>
            <div className="rounded-xl border bg-white p-4 shadow-sm space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{almacen.nombre}</h3>
                  <p className="text-sm text-muted-foreground">Ubicación: {almacen.ubicacion}</p>
                </div>
                <div className="flex gap-2">
                  <CrudButton entity="Almacen" action="update" id={almacen.id} />
                  <CrudButton entity="Almacen" action="detail" id={almacen.id} />
                </div>
              </div>
              {activeTab === almacen.id && <AlmacenInventario almacenId={almacen.id} />}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
