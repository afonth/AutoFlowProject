import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

/* =========================
   TIPOS
========================= */

type CreatePiezaFormData = {
  codigo: string;
  nombre: string;
  descripcion: string;
  marca: string;
  categoria: string;
  precio: number | '';
};

type CreatePiezaFormErrors = Partial<Record<keyof CreatePiezaFormData, string>>;

interface Pieza {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  marca: string;
  categoria?: string;
  precio: number;
}

interface CreatePiezaFormProps {
  pieza?: Pieza;
}

/* =========================
   COMPONENTE
========================= */

export default function CreatePiezaForm({ pieza }: CreatePiezaFormProps) {
  const isEditMode = Boolean(pieza);

  /* =========================
     STATE
  ========================= */

  const [form, setForm] = useState<CreatePiezaFormData>({
    codigo: '',
    nombre: '',
    descripcion: '',
    marca: '',
    categoria: '',
    precio: '',
  });

  const [errors, setErrors] = useState<CreatePiezaFormErrors>({});
  const [loading, setLoading] = useState(false);

  /* =========================
     INIT UPDATE MODE
  ========================= */

  useEffect(() => {
    if (!pieza) return;

    setForm({
      codigo: pieza.codigo,
      nombre: pieza.nombre,
      descripcion: pieza.descripcion ?? '',
      marca: pieza.marca,
      categoria: pieza.categoria ?? '',
      precio: pieza.precio,
    });
  }, [pieza]);

  /* =========================
     VALIDACIONES
  ========================= */

  const validate = () => {
    const newErrors: CreatePiezaFormErrors = {};

    if (!form.codigo.trim()) newErrors.codigo = 'Código obligatorio';
    if (!form.nombre.trim()) newErrors.nombre = 'Nombre obligatorio';
    if (!form.marca.trim()) newErrors.marca = 'Marca obligatoria';

    if (form.precio === '' || Number(form.precio) <= 0) {
      newErrors.precio = 'Precio inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* =========================
     HANDLERS
  ========================= */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: name === 'precio' ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const url = isEditMode
        ? `http://localhost:3000/piezas/${pieza!.id}`
        : 'http://localhost:3000/piezas';

      const method = isEditMode ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          precio: Number(form.precio),
        }),
      });

      toast.success(isEditMode ? 'Pieza actualizada correctamente' : 'Pieza creada correctamente');
    } catch {
      toast.error('Error al guardar la pieza');
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="max-w-lg mx-auto rounded-2xl bg-white p-6 shadow">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label className="mb-2">Código</Label>
          <Input name="codigo" value={form.codigo} onChange={handleChange} />
          {errors.codigo && <p className="text-sm text-red-500">{errors.codigo}</p>}
        </div>

        <div>
          <Label className="mb-2">Nombre</Label>
          <Input name="nombre" value={form.nombre} onChange={handleChange} />
          {errors.nombre && <p className="text-sm text-red-500">{errors.nombre}</p>}
        </div>

        <div>
          <Label className="mb-2">Descripción</Label>
          <Input name="descripcion" value={form.descripcion} onChange={handleChange} />
        </div>

        <div>
          <Label className="mb-2">Marca</Label>
          <Input name="marca" value={form.marca} onChange={handleChange} />
        </div>

        <div>
          <Label className="mb-2">Categoría</Label>
          <Input name="categoria" value={form.categoria} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="mb-2">Precio</Label>
            <Input type="number" name="precio" value={form.precio} onChange={handleChange} />
            {errors.precio && <p className="text-sm text-red-500">{errors.precio}</p>}
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Pieza' : 'Crear Pieza'}
        </Button>
      </form>
    </div>
  );
}
