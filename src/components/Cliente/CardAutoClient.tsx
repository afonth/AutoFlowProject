import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface CardAutoClientProps {
  marca: string;
  modelo: string;
  anio: number;
  matricula: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function CardAutoClientComponent({
  marca,
  modelo,
  anio,
  matricula,
  onEdit,
  onDelete,
}: CardAutoClientProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>
          {marca} {modelo}
        </CardTitle>
        <CardDescription>Información del auto</CardDescription>
      </CardHeader>

      <CardContent className="space-y-1">
        <p>
          <span className="font-medium">Marca:</span> {marca}
        </p>
        <p>
          <span className="font-medium">Matricula:</span> {matricula}
        </p>
        <p>
          <span className="font-medium">Modelo:</span> {modelo}
        </p>
        <p>
          <span className="font-medium">Año:</span> {anio}
        </p>
      </CardContent>

      <CardFooter className="flex justify-end gap-2">
        <Button className="hover:cursor-pointer" variant="ghost" size="sm" onClick={onEdit}>
          Editar
        </Button>
        <Button className="hover:cursor-pointer" variant="destructive" size="sm" onClick={onDelete}>
          Eliminar
        </Button>
      </CardFooter>
    </Card>
  );
}
