import { Outlet, useMatch } from 'react-router-dom';
import CrudButton from '@/components/GCrudComponent';
import AutoTable from '@/components/Auto/AutoTable';

export default function AutoPage() {
  const isCreate = useMatch('/autos/create/*');
  const isUpdate = useMatch('/autos/update/*');

  const isFormRoute = Boolean(isCreate || isUpdate);

  return (
    <>
      <div className="flex flex-col items-center my-6">
        <h1 className="text-3xl font-bold">Gestionar Autos</h1>
        <div className="w-24 h-1 bg-primary rounded-full mt-2" />
      </div>

      {isFormRoute ? (
        <Outlet />
      ) : (
        <>
          <CrudButton entity="Autos" action="create" />
          <AutoTable />
        </>
      )}
    </>
  );
}
