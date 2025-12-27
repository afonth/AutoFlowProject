import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type CreateTallerFormData = {
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
};

export default function CreateTallerForm() {
  const [form, setForm] = useState<CreateTallerFormData>({
    nombre: '',
    direccion: '',
    telefono: '',
    email: '',
  });

  const [errors, setErrors] = useState<Partial<CreateTallerFormData>>({});
  const [loading, setLoading] = useState(false);

  /* =========================
     VALIDACIONES
  ========================= */
  const validate = () => {
    const newErrors: Partial<CreateTallerFormData> = {};

    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!form.direccion.trim()) newErrors.direccion = 'La dirección es obligatoria';

    if (!form.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio';
    else if (!/^[0-9+\-\s]{6,}$/.test(form.telefono)) newErrors.telefono = 'Teléfono inválido';

    if (!form.email.trim()) newErrors.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Email inválido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      await fetch('http://localhost:3000/talleres', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      alert('Taller creado correctamente');
      setForm({ nombre: '', direccion: '', telefono: '', email: '' });
    } catch (error) {
      alert('Error al crear el taller');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-2xl shadow">
      <h2 className="text-xl font-semibold mb-4">Crear Taller</h2>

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
          {loading ? 'Guardando...' : 'Crear Taller'}
        </Button>
      </form>
    </div>
  );
}
