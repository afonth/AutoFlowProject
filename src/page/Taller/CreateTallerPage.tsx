import CreateTallerForm from '@/components/Taller/CreateTaller';

export default function CreateTallerPage() {
  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Crear Taller
      </h1>

      <CreateTallerForm />
    </div>
  );
}
