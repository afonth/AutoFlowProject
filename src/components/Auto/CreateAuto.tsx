import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

/* =========================
   TIPOS
========================= */

type CreateAutoFormData = {
  marca: string;
  modelo: string;
  anio: number | '';
  matricula: string;
  clienteId: string;
};

type CreateAutoFormErrors = Partial<Record<keyof CreateAutoFormData, string>>;

interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
}

interface Auto {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  matricula: string;
  cliente?: Cliente;
}

interface CreateAutoFormProps {
  auto?: Auto;
}

/* =========================
   COMPONENTE
========================= */

export default function CreateAutoForm({ auto }: CreateAutoFormProps) {
  const isEditMode = Boolean(auto);
  const [searchParams] = useSearchParams();
  const clienteIdFromUrl = searchParams.get('clienteId');

  /* =========================
     STATE
  ========================= */

  const [form, setForm] = useState<CreateAutoFormData>({
    marca: '',
    modelo: '',
    anio: '',
    matricula: '',
    clienteId: clienteIdFromUrl ?? '',
  });

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(null);
  const [errors, setErrors] = useState<CreateAutoFormErrors>({});
  const [loading, setLoading] = useState(false);

  /* =========================
     INIT UPDATE MODE
  ========================= */

  useEffect(() => {
    if (!auto) return;

    setForm({
      marca: auto.marca,
      modelo: auto.modelo,
      anio: auto.anio,
      matricula: auto.matricula,
      clienteId: auto.cliente?.id ?? '',
    });

    if (auto.cliente) {
      setClienteSeleccionado(auto.cliente);
    }
  }, [auto]);

  /* =========================
     LOAD CLIENTES
  ========================= */

  useEffect(() => {
    fetch('http://localhost:3000/clientes')
      .then(res => res.json())
      .then(data => {
        setClientes(data);

        if (clienteIdFromUrl) {
          const cliente = data.find((c: Cliente) => c.id === clienteIdFromUrl);
          if (cliente) {
            setClienteSeleccionado(cliente);
          }
        }
      })
      .catch(() => toast.error('Error cargando clientes'));
  }, [clienteIdFromUrl]);

  /* =========================
     VALIDACIONES
  ========================= */

  const validate = () => {
    const newErrors: CreateAutoFormErrors = {};

    if (!form.marca.trim()) newErrors.marca = 'Marca obligatoria';
    if (!form.modelo.trim()) newErrors.modelo = 'Modelo obligatorio';
    if (!form.matricula.trim()) newErrors.matricula = 'Matrícula obligatoria';

    if (form.anio === '' || Number(form.anio) < 1900) {
      newErrors.anio = 'Año inválido';
    }

    if (!form.clienteId) {
      newErrors.clienteId = 'Debe seleccionar un cliente';
    }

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
      [name]: name === 'anio' ? (value === '' ? '' : Number(value)) : value,
    }));

    if (name === 'clienteId') {
      const cliente = clientes.find(c => c.id === value) || null;
      setClienteSeleccionado(cliente);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const url = isEditMode
        ? `http://localhost:3000/autos/${auto!.id}`
        : 'http://localhost:3000/autos';

      const method = isEditMode ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          anio: Number(form.anio),
        }),
      });

      toast.success(isEditMode ? 'Auto actualizado correctamente' : 'Auto creado correctamente');
    } catch {
      toast.error('Error al guardar el auto');
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow">
      {clienteSeleccionado && (
        <div className="mb-4 rounded-lg border bg-muted p-3 text-sm">
          <strong>Cliente:</strong> {clienteSeleccionado.nombre} {clienteSeleccionado.apellido}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Marca</Label>
          <Input name="marca" value={form.marca} onChange={handleChange} />
          {errors.marca && <p className="text-sm text-red-500">{errors.marca}</p>}
        </div>

        <div>
          <Label>Modelo</Label>
          <Input name="modelo" value={form.modelo} onChange={handleChange} />
          {errors.modelo && <p className="text-sm text-red-500">{errors.modelo}</p>}
        </div>

        <div>
          <Label>Año</Label>
          <Input type="number" name="anio" value={form.anio} onChange={handleChange} />
          {errors.anio && <p className="text-sm text-red-500">{errors.anio}</p>}
        </div>

        <div>
          <Label>Matrícula</Label>
          <Input name="matricula" value={form.matricula} onChange={handleChange} />
          {errors.matricula && <p className="text-sm text-red-500">{errors.matricula}</p>}
        </div>

        {isEditMode && (
          <div>
            <Label>Cliente</Label>
            <select
              name="clienteId"
              value={form.clienteId}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm"
            >
              <option value="">Seleccione un cliente</option>
              {clientes.map(c => (
                <option key={c.id} value={c.id}>
                  {c.nombre} {c.apellido}
                </option>
              ))}
            </select>
            {errors.clienteId && <p className="text-sm text-red-500">{errors.clienteId}</p>}
          </div>
        )}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Auto' : 'Crear Auto'}
        </Button>
      </form>
    </div>
  );
}
