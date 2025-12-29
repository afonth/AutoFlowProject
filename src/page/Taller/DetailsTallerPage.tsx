import { useParams } from 'react-router-dom';

export default function DetailsTallerPage() {
  const { id } = useParams<{ id: string }>();

  return <h1>Detalle del taller {id}</h1>;
}
