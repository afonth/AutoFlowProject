import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import type { EstadoOT } from '@/lib/const';
import { ESTADOS_OT } from '@/lib/const';

/* =========================
   TIPOS
========================= */

type OrdenTrabajoFormData = {
  tallerId: string;
  clienteId: string;
  autoId: string;
  mecanicoId: string;
  descripcion: string;
  presupuesto: string;
  fechaReserva?: string;
  estado: EstadoOT;
};

interface OrdenTrabajo {
  id: string;
  estado: EstadoOT;
  presupuesto: number;
  descripcion: string;
  cliente: { id: string };
  auto: { id: string };
  mecanico: { id: string };
  taller: { id: string };
}

interface CreateUpdateOrdenTrabajoFormProps {
  ordenTrabajo?: OrdenTrabajo;
}

/* =========================
   COMPONENTE
========================= */

export default function CreateUpdateOrdenTrabajoForm({
  ordenTrabajo,
}: CreateUpdateOrdenTrabajoFormProps) {
  const isEditMode = Boolean(ordenTrabajo?.id);

  const [form, setForm] = useState<OrdenTrabajoFormData>({
    tallerId: '',
    clienteId: '',
    autoId: '',
    mecanicoId: '',
    descripcion: '',
    presupuesto: '',
    fechaReserva: '',
    estado: ESTADOS_OT.RECIBIDO,
  });

  const [loading, setLoading] = useState(false);

  /* =========================
     CARGA UPDATE
  ========================= */
  useEffect(() => {
    if (!ordenTrabajo) return;

    setForm({
      tallerId: ordenTrabajo.taller.id,
      clienteId: ordenTrabajo.cliente.id,
      autoId: ordenTrabajo.auto.id,
      mecanicoId: ordenTrabajo.mecanico.id,
      descripcion: ordenTrabajo.descripcion,
      presupuesto: String(ordenTrabajo.presupuesto),
      estado: ordenTrabajo.estado,
      fechaReserva: '',
    });
  }, [ordenTrabajo]);

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /* =========================
     SUBMIT
  ========================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.descripcion.trim()) {
      toast.error('La descripción es obligatoria');
      return;
    }

    if (!form.presupuesto || Number(form.presupuesto) <= 0) {
      toast.error('Presupuesto inválido');
      return;
    }

    try {
      setLoading(true);

      const url = isEditMode
        ? `http://localhost:3000/orden-trabajo/${ordenTrabajo!.id}`
        : 'http://localhost:3000/orden-trabajo';

      const method = isEditMode ? 'PUT' : 'POST';

      const body = isEditMode
        ? {
            descripcion: form.descripcion,
            presupuesto: Number(form.presupuesto),
            estado: form.estado,
            mecanicoId: form.mecanicoId,
          }
        : {
            descripcion: form.descripcion,
            presupuesto: Number(form.presupuesto),
            estado: ESTADOS_OT.RECIBIDO,
            fechaReserva: form.fechaReserva || undefined,
            tallerId: form.tallerId,
            clienteId: form.clienteId,
            autoId: form.autoId,
            mecanicoId: form.mecanicoId,
          };

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      toast.success(isEditMode ? 'Orden de trabajo actualizada' : 'Orden de trabajo creada');

      if (!isEditMode) {
        setForm({
          tallerId: '',
          clienteId: '',
          autoId: '',
          mecanicoId: '',
          descripcion: '',
          presupuesto: '',
          fechaReserva: '',
          estado: ESTADOS_OT.RECIBIDO,
        });
      }
    } catch {
      toast.error('Error al guardar la orden de trabajo');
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
          <Label>Descripción</Label>
          <Input name="descripcion" value={form.descripcion} onChange={handleChange} />
        </div>

        <div>
          <Label>Presupuesto</Label>
          <Input
            name="presupuesto"
            type="number"
            value={form.presupuesto}
            onChange={handleChange}
          />
        </div>

        {!isEditMode && (
          <div>
            <Label>Fecha de reserva</Label>
            <Input
              name="fechaReserva"
              type="date"
              value={form.fechaReserva}
              onChange={handleChange}
            />
          </div>
        )}

        {isEditMode && (
          <div>
            <Label>Estado</Label>
            <select
              name="estado"
              value={form.estado}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm"
            >
              {Object.values(ESTADOS_OT).map(estado => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>
          </div>
        )}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Guardando...' : isEditMode ? 'Actualizar Orden' : 'Crear Orden'}
        </Button>
      </form>
    </div>
  );
}
