import { Button } from '@/components/ui/button';
import { ArrowUpRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type CrudAction = 'create' | 'update' | 'delete';

interface CrudButtonProps {
  entity: string;
  action: CrudAction;
  id?: string;
}

const labels: Record<CrudAction, string> = {
  create: 'Crear',
  update: 'Actualizar',
  delete: 'Eliminar',
};

export default function CrudButton({ entity, action, id }: CrudButtonProps) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    if (id) {
      navigate(`/${entity}/${action}/${id}`);
    } else {
      navigate(`/${entity}/${action}`);
    }
  };

  return (
    <Button size="sm" onClick={handleNavigate} className="ml-auto">
      {labels[action]} {entity}
      <ArrowUpRightIcon className="ml-2 h-4 w-4" />
    </Button>
  );
}
