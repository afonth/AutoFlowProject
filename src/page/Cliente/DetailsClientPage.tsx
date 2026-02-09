import GalleryCardAutoClientComponent from '@/components/Cliente/GalleryCardAutoClient';
import DetailsClientComponent from '@/components/Cliente/DetailsClient';
import { useParams } from 'react-router-dom';

export default function DetailsClientPage() {
  const { id: clientId } = useParams<{ id: string }>();

  return (
    <>
      <div className="max-w-5xl mx-auto my-6 px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Detalles del Cliente</h1>
          <div className="w-24 h-1 bg-primary rounded-full mx-auto mt-2" />
        </div>
        <DetailsClientComponent clientId={clientId!} />
        <GalleryCardAutoClientComponent clientId={clientId!} />
      </div>
    </>
  );
}
