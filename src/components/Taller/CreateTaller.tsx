import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

/* =========================
   TIPOS
========================= */

type CreateTallerFormData = {
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
};

export interface Taller {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
}

interface CreateTallerFormProps {
  taller?: Taller;
}

/* =========================
   COMPONENTE
========================= */

export default function CreateTallerForm({ taller }: CreateTallerFormProps) {
  const [form, setForm] = useState<CreateTallerFormData>({
    nombre: '',
    direccion: '',
    telefono: '',
    email: '',
  });

  const [errors, setErrors] = useState<Partial<CreateTallerFormData>>({});
  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(taller?.id);

  /* =========================
     CARGAR DATOS SI ES UPDATE
  ========================= */
  useEffect(() => {
    if (taller) {
      setForm({
        nombre: taller.nombre,
        direccion: taller.direccion,
        telefono: taller.telefono,
        email: taller.email,
      });
    }
  }, [taller]);

  /* =========================
     VALIDACIONES
  ========================= */
  const validate = () => {
    const newErrors: Partial<CreateTallerFormData> = {};

    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!form.direccion.trim()) newErrors.direccion = 'La dirección es obligatoria';

    if (!form.telefono.trim()) {
      newErrors.telefono = 'El teléfono es obligatorio';
    } else if (!/^[0-9+\-\s]{6,}$/.test(form.telefono)) {
      newErrors.telefono = 'Teléfono inválido';
    }

    if (!form.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Email inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const url = isEditMode
        ? `http://localhost:3000/talleres/${taller!.id}`
        : 'http://localhost:3000/talleres';

      const method = isEditMode ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      toast.success(
        isEditMode ? 'Taller actualizado correctamente' : 'Taller creado correctamente'
      );

      if (!isEditMode) {
        setForm({ nombre: '', direccion: '', telefono: '', email: '' });
      }
    } catch {
      toast.error('Error al guardar el taller');
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-2xl shadow">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* NOMBRE */}
        <div>
          <Label htmlFor="nombre">Nombre</Label>
          <Input id="nombre" name="nombre" value={form.nombre} onChange={handleChange} />
          {errors.nombre && <p className="text-sm text-red-500">{errors.nombre}</p>}
        </div>

        {/* DIRECCIÓN */}
        <div>
          <Label htmlFor="direccion">Dirección</Label>
          <Input id="direccion" name="direccion" value={form.direccion} onChange={handleChange} />
          {errors.direccion && <p className="text-sm text-red-500">{errors.direccion}</p>}
        </div>

        {/* TELÉFONO */}
        <div>
          <Label htmlFor="telefono">Teléfono</Label>
          <Input id="telefono" name="telefono" value={form.telefono} onChange={handleChange} />
          {errors.telefono && <p className="text-sm text-red-500">{errors.telefono}</p>}
        </div>

        {/* EMAIL */}
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Taller' : 'Crear Taller'}
        </Button>
      </form>
    </div>
  );
}
