import { useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import { Button } from '@/components/ui/button';
import { Upload, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

type PiezaExcel = {
  codigo: string;
  nombre: string;
  descripcion: string;
  marca: string;
  categoria?: string;
  precio: number;
};

type ImportState = 'idle' | 'uploading' | 'processing' | 'done' | 'error';

export default function ImportCatalogoPiezas() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<PiezaExcel[]>([]);
  const [state, setState] = useState<ImportState>('idle');
  const [progress, setProgress] = useState(0);

  /* =========================
     FILE SELECT
  ========================= */
  const handleFileSelect = () => {
    if (state !== 'idle') return;
    inputRef.current?.click();
  };

  /* =========================
     READ EXCEL (PREVIEW)
  ========================= */
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.name.endsWith('.xlsx')) {
      toast.error('Solo se permiten archivos .xlsx');
      return;
    }

    setFile(selectedFile);

    const buffer = await selectedFile.arrayBuffer();
    const workbook = XLSX.read(buffer);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const json = XLSX.utils.sheet_to_json<PiezaExcel>(sheet, {
      defval: '',
    });

    if (!json.length) {
      toast.error('El archivo no contiene datos');
      return;
    }

    setData(json);
    setState('idle');
    setProgress(0);
  };

  /* =========================
     IMPORT
  ========================= */
  const handleImport = async () => {
    if (!file) {
      toast.error('No hay archivo para importar');
      return;
    }

    try {
      setState('uploading');
      setProgress(10);

      const timer1 = setTimeout(() => setProgress(40), 300);
      const timer2 = setTimeout(() => setState('processing'), 500);
      const timer3 = setTimeout(() => setProgress(70), 800);

      const formData = new FormData();
      formData.append('file', file); // 👈 CLAVE

      const res = await fetch('http://localhost:3000/piezas/import-excel', {
        method: 'POST',
        body: formData, // ❗ SIN headers
      });

      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);

      if (!res.ok) throw new Error();

      const result = await res.json();

      setProgress(100);
      setState('done');

      toast.success(`Importadas: ${result.insertadas} | Errores: ${result.errores.length}`);

      setData([]);
      setFile(null);
    } catch {
      setState('error');
      toast.error('Error al importar catálogo');
    }
  };

  /* =========================
     UI
  ========================= */
  const isLoading = state === 'uploading' || state === 'processing';

  return (
    <div className="space-y-4">
      <input ref={inputRef} type="file" accept=".xlsx" hidden onChange={handleFileChange} />

      <Button
        size="sm"
        onClick={handleFileSelect}
        disabled={isLoading}
        className="flex items-center gap-2"
      >
        {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Upload size={16} />}
        Importar Catálogo
      </Button>

      {data.length > 0 && (
        <div className="rounded-lg border p-3 space-y-3">
          <p className="text-sm font-medium">Preview ({data.length} piezas)</p>

          {/* PROGRESS */}
          {isLoading && (
            <div className="space-y-1">
              <div className="h-2 rounded bg-muted">
                <div
                  className="h-2 rounded bg-primary transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {state === 'uploading' && 'Enviando archivo...'}
                {state === 'processing' && 'Procesando catálogo...'}
              </p>
            </div>
          )}

          {/* TABLE */}
          <div className="max-h-64 overflow-auto border rounded">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="p-2 text-left">Código</th>
                  <th className="p-2 text-left">Nombre</th>
                  <th className="p-2 text-left">Marca</th>
                  <th className="p-2 text-right">Precio</th>
                </tr>
              </thead>
              <tbody>
                {data.slice(0, 10).map((p, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{p.codigo}</td>
                    <td className="p-2">{p.nombre}</td>
                    <td className="p-2">{p.marca}</td>
                    <td className="p-2 text-right">${p.precio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Button onClick={handleImport} disabled={isLoading} className="flex items-center gap-2">
            <Check size={16} />
            Confirmar Importación
          </Button>
        </div>
      )}
    </div>
  );
}
