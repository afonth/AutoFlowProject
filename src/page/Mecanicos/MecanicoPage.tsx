import CrudButton from '@/components/GCrudComponent';
import MecanicoTable from '@/components/Mecanico/MecanicoTable';

export default function MecanicoPage() {
  return (
    <>
      <div className="flex flex-col items-center my-6">
        <h1 className="text-3xl font-bold">Gestionar Mecánicos</h1>
        <div className="w-24 h-1 bg-primary rounded-full mt-2" />
      </div>

      <CrudButton entity="Mecánicos" action="create" />
      <MecanicoTable />
    </>
  );
}
