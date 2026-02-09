import type { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type Cliente = {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  taller: {
    id: string;
    nombre: string;
  } | null;
};

interface ClienteColumnsProps {
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onCreateAuto: (id: string) => void;
}

export function getClienteColumns({
  onView,
  onEdit,
  onCreateAuto,
}: ClienteColumnsProps): ColumnDef<Cliente>[] {
  return [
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
      header: 'Apellidos',
    },
    {
      accessorKey: 'CI',
      header: 'CI',
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'telefono',
      header: 'Teléfono',
    },
    {
      accessorKey: 'taller',
      header: 'Taller',
      cell: ({ row }) => row.original.taller?.nombre ?? '—',
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const cliente = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Acciones</DropdownMenuLabel>

              <DropdownMenuItem onClick={() => onView(cliente.id)}>Ver detalles</DropdownMenuItem>

              <DropdownMenuItem onClick={() => onEdit(cliente.id)}>
                Modificar cliente
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={() => onCreateAuto(cliente.id)}>
                Crear auto
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
