import CrudButton from '@/components/GCrudComponent';
import GalleryTallerComponent from '@/components/Taller/GalleryTaller';
export default function TallerPage() {
  return (
    <>
      <h1>Taller Page</h1>
      <CrudButton entity="Taller" action="create" />
      <GalleryTallerComponent />
    </>
  );
}
