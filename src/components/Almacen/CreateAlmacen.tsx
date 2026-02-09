import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

/* =========================
   TIPOS
========================= */

type CreateAlmacenFormData = {
  nombre: string;
  ubicacion: string;
  tallerId: string;
};

type CreateAlmacenFormErrors = Partial<Record<keyof CreateAlmacenFormData, string>>;

interface Taller {
  id: string;
  nombre: string;
}

interface Almacen {
  id: string;
  nombre: string;
  ubicacion: string;
  taller?: Taller;
}

interface CreateAlmacenFormProps {
  almacen?: Almacen;
}

/* =========================
   COMPONENTE
========================= */

export default function CreateAlmacenForm({ almacen }: CreateAlmacenFormProps) {
  const isEditMode = Boolean(almacen);

  /* =========================
     STATE
  ========================= */

  const [form, setForm] = useState<CreateAlmacenFormData>({
    nombre: '',
    ubicacion: '',
    tallerId: '',
  });

  const [talleres, setTalleres] = useState<Taller[]>([]);
  const [errors, setErrors] = useState<CreateAlmacenFormErrors>({});
  const [loading, setLoading] = useState(false);

  /* =========================
     INIT UPDATE MODE
  ========================= */

  useEffect(() => {
    if (!almacen) return;

    setForm({
      nombre: almacen.nombre,
      ubicacion: almacen.ubicacion,
      tallerId: almacen.taller?.id ?? '',
    });
  }, [almacen]);

  /* =========================
     LOAD TALLERES
  ========================= */

  useEffect(() => {
    fetch('http://localhost:3000/talleres')
      .then(res => res.json())
      .then(setTalleres)
      .catch(() => toast.error('Error cargando talleres'));
  }, []);

  /* =========================
     VALIDACIONES
  ========================= */

  const validate = () => {
    const newErrors: CreateAlmacenFormErrors = {};

    if (!form.nombre.trim()) newErrors.nombre = 'Nombre obligatorio';
    if (!form.ubicacion.trim()) newErrors.ubicacion = 'Ubicación obligatoria';
    if (!form.tallerId) newErrors.tallerId = 'Debe seleccionar un taller';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* =========================
     HANDLERS
  ========================= */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const url = isEditMode
        ? `http://localhost:3000/almacenes/${almacen!.id}`
        : 'http://localhost:3000/almacenes';

      const method = isEditMode ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      toast.success(
        isEditMode ? 'Almacén actualizado correctamente' : 'Almacén creado correctamente'
      );
    } catch {
      toast.error('Error al guardar el almacén');
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Nombre</Label>
          <Input name="nombre" value={form.nombre} onChange={handleChange} />
          {errors.nombre && <p className="text-sm text-red-500">{errors.nombre}</p>}
        </div>

        <div>
          <Label>Ubicación</Label>
          <Input name="ubicacion" value={form.ubicacion} onChange={handleChange} />
          {errors.ubicacion && <p className="text-sm text-red-500">{errors.ubicacion}</p>}
        </div>

        <div>
          <Label>Taller</Label>
          <select
            name="tallerId"
            value={form.tallerId}
            onChange={handleChange}
            className="w-full rounded-md border px-3 py-2 text-sm"
            disabled={isEditMode} // 🔒 UX: no permitir cambiar taller en edición
          >
            <option value="">Seleccione un taller</option>
            {talleres.map(t => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </select>
          {errors.tallerId && <p className="text-sm text-red-500">{errors.tallerId}</p>}
          {isEditMode && (
            <p className="text-xs text-muted-foreground mt-1">
              El taller no puede modificarse si el almacén tiene stock
            </p>
          )}
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Almacén' : 'Crear Almacén'}
        </Button>
      </form>
    </div>
  );
}
