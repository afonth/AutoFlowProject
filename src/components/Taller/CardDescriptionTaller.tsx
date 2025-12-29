import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CrudButton from '../GCrudComponent';

interface CardDescriptionTallerProps {
  id: string;
  nombre: string;
  email?: string;
  telefono?: string;
  direccion: string;
  footer?: React.ReactNode;
  onClick?: () => void;
}
export default function CardDescriptionTaller({
  id,
  nombre,
  direccion,
  email,
  telefono,
  onClick,
}: CardDescriptionTallerProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle>{nombre}</CardTitle>
        <CardDescription>{direccion}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-1 text-sm text-muted-foreground">
        {email && <p>Email: {email}</p>}
        {telefono && <p>Teléfono: {telefono}</p>}
      </CardContent>

      <CardFooter>
        <Button variant="ghost" onClick={onClick}>
          Ver Detalles
        </Button>
        <CrudButton entity="taller" action="update" id={id} />
      </CardFooter>
    </Card>
  );
}
