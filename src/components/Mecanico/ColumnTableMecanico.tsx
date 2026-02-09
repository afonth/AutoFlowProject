import type { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, ArrowUpDown, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

/* =========================
   TIPOS
========================= */

export type OrdenTrabajo = {
  id: string;
  estado: string;
};

export type Mecanico = {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  categoria: string;
  telefono: string;
  email: string;
  rol?: string;
  taller?: {
    id: string;
    nombre: string;
  };
  ordenesTrabajo: OrdenTrabajo[] | null;
};

interface MecanicoColumnsProps {
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onCreateOT: (id: string) => void;
}

/* =========================
   COLUMNAS
========================= */

export function getMecanicoColumns({
  onView,
  onEdit,
  onCreateOT,
}: MecanicoColumnsProps): ColumnDef<Mecanico>[] {
  return [
    {
      accessorKey: 'CI',
      header: 'CI',
    },
    {
      accessorKey: 'nombre',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Nombre
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
    },
    {
      accessorKey: 'apellido',
      header: 'Apellido',
    },
    {
      accessorKey: 'categoria',
      header: 'Categoría',
    },
    {
      accessorKey: 'taller',
      header: 'Taller',
      cell: ({ row }) => row.original.taller?.nombre ?? '—',
    },

    /* =========================
       DISPONIBILIDAD (PRO)
    ========================= */
    {
      id: 'disponible',
      header: 'Disponible',
      accessorFn: row => {
        if (!row.ordenesTrabajo || row.ordenesTrabajo.length === 0) return true;
        return row.ordenesTrabajo.every(ot => ot.estado === 'FINALIZADA');
      },
      cell: ({ getValue }) => {
        const disponible = getValue<boolean>();

        return (
          <div
            className={`flex items-center justify-center rounded-full px-2 py-1 ${
              disponible ? 'bg-green-100' : 'bg-red-100'
            }`}
            title={disponible ? 'Disponible' : 'Ocupado'}
          >
            {disponible ? (
              <>
                <CheckCircle className="h-4 w-4 text-green-700" />
                <span className="sr-only">Disponible</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-red-700" />
                <span className="sr-only">Ocupado</span>
              </>
            )}
          </div>
        );
      },
    },

    /* =========================
       ACCIONES
    ========================= */
    {
      id: 'actions',
      cell: ({ row }) => {
        const mecanico = row.original;

        const disponible =
          !mecanico.ordenesTrabajo ||
          mecanico.ordenesTrabajo.every(ot => ot.estado === 'FINALIZADA');

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Acciones</DropdownMenuLabel>

              <DropdownMenuItem onClick={() => onView(mecanico.id)}>Ver detalles</DropdownMenuItem>

              <DropdownMenuItem onClick={() => onEdit(mecanico.id)}>
                Modificar mecánico
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem disabled={!disponible} onClick={() => onCreateOT(mecanico.id)}>
                Asignar OT
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
