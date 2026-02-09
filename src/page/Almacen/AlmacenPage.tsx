import CrudButton from '@/components/GCrudComponent';
import { AlmacenTabsContainer } from '@/components/Almacen/AlmacenTabsContainer';
export default function AlmacenPage() {
  return (
    <>
      <div className="flex flex-col items-center my-6">
        <h1 className="text-3xl font-bold">Gestionar Almacén</h1>
        <div className="w-24 h-1 bg-primary rounded-full mt-2" />
      </div>

      <CrudButton entity="Almacen" action="create" />
      <div className="mt-4">
        <AlmacenTabsContainer />
      </div>
    </>
  );
}
