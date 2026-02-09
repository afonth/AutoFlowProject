import CrudButton from '@/components/GCrudComponent';
import GalleryTallerComponent from '@/components/Taller/GalleryTaller';
export default function TallerPage() {
  return (
    <>
      <div className="flex flex-col items-center my-6">
        <h1 className="text-3xl font-bold">Getionar Taller</h1>
        <div className="w-24 h-1 bg-primary rounded-full mt-2" />
      </div>

      <CrudButton entity="Taller" action="create" />
      <GalleryTallerComponent />
    </>
  );
}
