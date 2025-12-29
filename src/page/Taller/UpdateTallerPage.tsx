import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useParams } from 'react-router-dom';

export default function UpdateTallerPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <Button variant="link">
        <Link to="/taller">Regresar</Link>
      </Button>
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Actualizar Taller {id}
      </h1>
    </div>
  );
}
