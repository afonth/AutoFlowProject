import { Button } from '@/components/ui/button';
import { ArrowUpRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type CrudAction = 'create' | 'update' | 'delete' | 'detail';

interface CrudButtonProps {
  entity: string;
  action: CrudAction;
  id?: string;
}

const labels: Record<CrudAction, string> = {
  create: 'Crear',
  update: 'Actualizar',
  delete: 'Eliminar',
  detail: 'Detalles',
};

export default function CrudButton({ entity, action, id }: CrudButtonProps) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    const basePath = `/${entity.toLowerCase()}/${action}`;
    navigate(id ? `${basePath}/${id}` : basePath);
  };

  return (
    <Button size="sm" onClick={handleNavigate} className="hover:cursor-pointer">
      {labels[action]} {entity}
      <ArrowUpRightIcon className="ml-2 h-4 w-4" />
    </Button>
  );
}
