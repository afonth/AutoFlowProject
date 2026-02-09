import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

/* =========================
   TIPOS
========================= */

type CreateClienteFormData = {
  CI: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  tallerId: string;
};

export interface Cliente {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  tallerId: string;
}

interface Taller {
  id: string;
  nombre: string;
}

interface CreateClienteFormProps {
  cliente?: Cliente;
}

/* =========================
   COMPONENTE
========================= */

export default function CreateClienteForm({ cliente }: CreateClienteFormProps) {
  const [form, setForm] = useState<CreateClienteFormData>({
    CI: '',
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    tallerId: '',
  });

  const [talleres, setTalleres] = useState<Taller[]>([]);
  const [errors, setErrors] = useState<Partial<CreateClienteFormData>>({});
  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(cliente?.id);

  /* =========================
     CARGAR TALLERES
  ========================= */
  useEffect(() => {
    fetch('http://localhost:3000/talleres')
      .then(res => res.json())
      .then(data => setTalleres(data))
      .catch(() => toast.error('Error cargando talleres'));
  }, []);

  /* =========================
     CARGAR CLIENTE (UPDATE)
  ========================= */
  useEffect(() => {
    if (cliente) {
      setForm({
        CI: cliente.CI,
        nombre: cliente.nombre,
        apellido: cliente.apellido,
        telefono: cliente.telefono,
        email: cliente.email,
        tallerId: cliente.tallerId,
      });
    }
  }, [cliente]);

  /* =========================
     VALIDACIONES
  ========================= */
  const validate = () => {
    const newErrors: Partial<CreateClienteFormData> = {};

    if (!form.CI.trim()) {
      newErrors.CI = 'CI obligatoria';
    } else if (!/^\d{8}$/.test(form.CI)) {
      newErrors.CI = 'La CI debe tener exactamente 8 números';
    }

    if (!form.nombre.trim()) newErrors.nombre = 'Nombre obligatorio';
    if (!form.apellido.trim()) newErrors.apellido = 'Apellido obligatorio';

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
        ? `http://localhost:3000/clientes/${cliente!.id}`
        : 'http://localhost:3000/clientes';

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
        isEditMode ? 'Cliente actualizado correctamente' : 'Cliente creado correctamente'
      );

      if (!isEditMode) {
        setForm({
          CI: '',
          nombre: '',
          apellido: '',
          telefono: '',
          email: '',
          tallerId: '',
        });
      }
    } catch {
      toast.error('Error al guardar el cliente');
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
        {/* CI */}
        <div>
          <Label>CI</Label>
          <Input name="CI" value={form.CI} onChange={handleChange} maxLength={8} />
          {errors.CI && <p className="text-sm text-red-500">{errors.CI}</p>}
        </div>

        {/* NOMBRE */}
        <div>
          <Label>Nombre</Label>
          <Input name="nombre" value={form.nombre} onChange={handleChange} />
          {errors.nombre && <p className="text-sm text-red-500">{errors.nombre}</p>}
        </div>

        {/* APELLIDO */}
        <div>
          <Label>Apellido</Label>
          <Input name="apellido" value={form.apellido} onChange={handleChange} />
          {errors.apellido && <p className="text-sm text-red-500">{errors.apellido}</p>}
        </div>

        {/* TELÉFONO */}
        <div>
          <Label>Teléfono</Label>
          <Input name="telefono" value={form.telefono} onChange={handleChange} />
          {errors.telefono && <p className="text-sm text-red-500">{errors.telefono}</p>}
        </div>

        {/* EMAIL */}
        <div>
          <Label>Email</Label>
          <Input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
        </div>

        {/* TALLER */}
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
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Cliente' : 'Crear Cliente'}
        </Button>
      </form>
    </div>
  );
}
