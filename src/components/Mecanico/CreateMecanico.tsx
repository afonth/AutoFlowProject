import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

/* =========================
   TIPOS
========================= */

type CreateMecanicoFormData = {
  CI: string;
  nombre: string;
  apellido: string;
  categoria: string;
  telefono: string;
  email: string;
  rol: string;
  tallerId: string;
};

export interface Mecanico {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  categoria: string;
  telefono: string;
  email: string;
  rol: string;
  taller: {
    id: string;
    nombre: string;
  };
}

interface Taller {
  id: string;
  nombre: string;
}

interface CreateMecanicoFormProps {
  mecanico?: Mecanico;
}

/* =========================
   COMPONENTE
========================= */

export default function CreateMecanicoForm({ mecanico }: CreateMecanicoFormProps) {
  const [form, setForm] = useState<CreateMecanicoFormData>({
    CI: '',
    nombre: '',
    apellido: '',
    categoria: '',
    telefono: '',
    email: '',
    rol: 'MECANICO',
    tallerId: '',
  });

  const [talleres, setTalleres] = useState<Taller[]>([]);
  const [errors, setErrors] = useState<Partial<CreateMecanicoFormData>>({});
  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(mecanico?.id);

  /* =========================
     CARGAR TALLERES
  ========================= */
  useEffect(() => {
    fetch('http://localhost:3000/talleres')
      .then(res => res.json())
      .then(setTalleres)
      .catch(() => toast.error('Error cargando talleres'));
  }, []);

  /* =========================
     CARGAR MECÁNICO (UPDATE)
  ========================= */
  useEffect(() => {
    if (!mecanico) return;

    setForm({
      CI: mecanico.CI,
      nombre: mecanico.nombre,
      apellido: mecanico.apellido,
      categoria: mecanico.categoria,
      telefono: mecanico.telefono,
      email: mecanico.email,
      rol: mecanico.rol,
      tallerId: mecanico.taller.id,
    });
  }, [mecanico]);

  /* =========================
     VALIDACIONES
  ========================= */
  const validate = () => {
    const newErrors: Partial<CreateMecanicoFormData> = {};

    if (!form.CI.trim()) {
      newErrors.CI = 'CI obligatoria';
    } else if (!/^\d{8}$/.test(form.CI)) {
      newErrors.CI = 'La CI debe tener 8 dígitos';
    }

    if (!form.nombre.trim()) newErrors.nombre = 'Nombre obligatorio';
    if (!form.apellido.trim()) newErrors.apellido = 'Apellido obligatorio';
    if (!form.categoria.trim()) newErrors.categoria = 'Categoría obligatoria';

    if (!form.telefono.trim()) {
      newErrors.telefono = 'Teléfono obligatorio';
    } else if (!/^[0-9+\-\s]{6,}$/.test(form.telefono)) {
      newErrors.telefono = 'Teléfono inválido';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!form.tallerId) newErrors.tallerId = 'Debe seleccionar un taller';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
        ? `http://localhost:3000/mecanicos/${mecanico!.id}`
        : 'http://localhost:3000/mecanicos';

      const method = isEditMode ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          taller: { id: form.tallerId },
        }),
      });

      toast.success(
        isEditMode ? 'Mecánico actualizado correctamente' : 'Mecánico creado correctamente'
      );

      if (!isEditMode) {
        setForm({
          CI: '',
          nombre: '',
          apellido: '',
          categoria: '',
          telefono: '',
          email: '',
          rol: 'MECANICO',
          tallerId: '',
        });
      }
    } catch {
      toast.error('Error al guardar el mecánico');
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
        <div>
          <Label>CI</Label>
          <Input name="CI" value={form.CI} onChange={handleChange} maxLength={8} />
          {errors.CI && <p className="text-sm text-red-500">{errors.CI}</p>}
        </div>

        <div>
          <Label>Nombre</Label>
          <Input name="nombre" value={form.nombre} onChange={handleChange} />
          {errors.nombre && <p className="text-sm text-red-500">{errors.nombre}</p>}
        </div>

        <div>
          <Label>Apellido</Label>
          <Input name="apellido" value={form.apellido} onChange={handleChange} />
          {errors.apellido && <p className="text-sm text-red-500">{errors.apellido}</p>}
        </div>

        <div>
          <Label>Categoría</Label>
          <Input name="categoria" value={form.categoria} onChange={handleChange} />
          {errors.categoria && <p className="text-sm text-red-500">{errors.categoria}</p>}
        </div>

        <div>
          <Label>Teléfono</Label>
          <Input name="telefono" value={form.telefono} onChange={handleChange} />
          {errors.telefono && <p className="text-sm text-red-500">{errors.telefono}</p>}
        </div>

        <div>
          <Label>Email</Label>
          <Input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
        </div>

        <div>
          <Label>Taller</Label>
          <select
            name="tallerId"
            value={form.tallerId}
            onChange={handleChange}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option value="">Seleccione un taller</option>
            {talleres.map(t => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </select>
          {errors.tallerId && <p className="text-sm text-red-500">{errors.tallerId}</p>}
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Mecánico' : 'Crear Mecánico'}
        </Button>
      </form>
    </div>
  );
}
