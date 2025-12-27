import { Button } from '@/components/ui/button';
import { ArrowUpRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type crudComponentProps = {
  entity: string;
};

export default function CrudComponent({ entity }: crudComponentProps) {
  const navigate = useNavigate();

  const handleClick = (path: string) => {
    navigate(path);
  };
  return (
    <>
      <div className="flex gap-4 mt-2">
        <Button onClick={() => handleClick('create')}>
          Crear {entity}
          <ArrowUpRightIcon className="ml-2 h-4 w-4" />
        </Button>
        <Button onClick={() => handleClick('update')}>
          Actualizar {entity}
          <ArrowUpRightIcon className="ml-2 h-4 w-4" />
        </Button>
        <Button onClick={() => handleClick('delete')}>
          Borrar {entity}
          <ArrowUpRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </>
  );
}
