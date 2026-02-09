import CrudButton from '@/components/GCrudComponent';
import ClienteTable from '@/components/Cliente/ClienteTable';

export default function ClientePage() {
  return (
    <>
      <div className="flex flex-col items-center my-6">
        <h1 className="text-3xl font-bold">Getionar Cliente</h1>
        <div className="w-24 h-1 bg-primary rounded-full mt-2" />
      </div>

      <CrudButton entity="Clientes" action="create" />
      <ClienteTable />
    </>
  );
}
