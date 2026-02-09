import CrudButton from '@/components/GCrudComponent';
import { CatalogoPiezasResizableComponent } from '@/components/Pieza/CatalogoPiezas';
import ImportCatalogoPiezas from '@/components/Pieza/ImportarCatalogoPieza';

export default function PiezaPage() {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="my-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold">Gestionar Almacén</h1>
        <div className="mt-2 h-1 w-24 rounded-full bg-primary" />
      </div>

      {/* Acciones */}
      <div className="mb-4 flex gap-2 px-2">
        <CrudButton entity="Almacen" action="create" />
        <ImportCatalogoPiezas />
      </div>

      <div className="flex-1 overflow-hidden px-2 pb-2">
        <CatalogoPiezasResizableComponent />
      </div>
    </div>
  );
}
