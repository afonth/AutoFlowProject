import CreateAlmacenForm from '@/components/Almacen/CreateAlmacen';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function CreateAlmacenPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
        <Button variant="link" className="mb-4">
          <Link to="/almacenes">Regresar</Link>
        </Button>

        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
          Adicionar Almacén
        </h1>

        <CreateAlmacenForm />
      </div>
    </div>
  );
}
