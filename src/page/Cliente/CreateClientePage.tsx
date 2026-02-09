import CreateClienteForm from '@/components/Cliente/CreateCliente';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function CreateClientePage() {
  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link">
        <Link to="/clientes">Regresar</Link>
      </Button>
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Adicione Cliente
      </h1>

      <CreateClienteForm />
    </div>
  );
}
